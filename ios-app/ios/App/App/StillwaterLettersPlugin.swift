import Foundation
import UIKit
import Capacitor
import UserNotifications

/// Reminders for Letters: one local notification on the day each sealed letter arrives.
/// The lock screen only ever shows the fixed sentence below. The web page sends ids and times, never the words.
///
/// JS side:  window.Capacitor.Plugins.StillwaterLetters
@objc(StillwaterLettersPlugin)
public class StillwaterLettersPlugin: CAPPlugin, CAPBridgedPlugin, NotificationHandlerProtocol {
    public let identifier = "StillwaterLettersPlugin"
    public let jsName = "StillwaterLetters"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "status", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "request", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "schedule", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "pending", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "takeTapped", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "openSettings", returnType: CAPPluginReturnPromise)
    ]

    static let prefix = "sw-letter-"
    static let tappedKey = "sw_letter_tapped"
    static let message = "There's a message waiting for you."

    public override func load() {
        bridge?.notificationRouter.localNotificationHandler = self
    }

    /// Remember which letter's notification was tapped, until the page asks. Also used for a cold start.
    static func remember(_ response: UNNotificationResponse) {
        let id = response.notification.request.identifier
        guard id.hasPrefix(prefix) else { return }
        UserDefaults.standard.set(String(id.dropFirst(prefix.count)), forKey: tappedKey)
    }

    private func permission(_ done: @escaping (String) -> Void) {
        UNUserNotificationCenter.current().getNotificationSettings { settings in
            switch settings.authorizationStatus {
            case .authorized, .provisional, .ephemeral: done("granted")
            case .denied: done("denied")
            default: done("prompt")
            }
        }
    }

    @objc func status(_ call: CAPPluginCall) {
        permission { call.resolve(["permission": $0]) }
    }

    @objc func request(_ call: CAPPluginCall) {
        UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound]) { [weak self] _, _ in
            guard let self = self else { call.resolve(); return }
            self.permission { call.resolve(["permission": $0]) }
        }
    }

    /// `letters`: [{id, at (ms)}] still to arrive. Replaces every reminder set before. `clear`: ids already opened.
    @objc func schedule(_ call: CAPPluginCall) {
        let items = call.getArray("letters", JSObject.self) ?? []
        let opened = (call.getArray("clear", String.self) ?? []).map { Self.prefix + $0 }
        let center = UNUserNotificationCenter.current()
        center.getPendingNotificationRequests { requests in
            let mine = requests.map { $0.identifier }.filter { $0.hasPrefix(Self.prefix) }
            center.removePendingNotificationRequests(withIdentifiers: mine)
            if !opened.isEmpty { center.removeDeliveredNotifications(withIdentifiers: opened) }

            var set = 0
            for item in items.prefix(60) {
                guard let id = item["id"] as? String, let ms = (item["at"] as? NSNumber)?.doubleValue else { continue }
                let when = Date(timeIntervalSince1970: ms / 1000)
                if when <= Date() { continue }
                // a calendar trigger: it fires at that clock time where the phone is, and survives restarts
                let parts = Calendar.current.dateComponents([.year, .month, .day, .hour, .minute], from: when)
                let content = UNMutableNotificationContent()
                content.title = "Stillwater"
                content.body = Self.message
                content.sound = .default
                center.add(UNNotificationRequest(identifier: Self.prefix + id, content: content,
                                                 trigger: UNCalendarNotificationTrigger(dateMatching: parts, repeats: false)))
                set += 1
            }
            call.resolve(["scheduled": set])
        }
    }

    @objc func pending(_ call: CAPPluginCall) {
        UNUserNotificationCenter.current().getPendingNotificationRequests { requests in
            let mine = requests.map { $0.identifier }.filter { $0.hasPrefix(Self.prefix) }
            call.resolve(["count": mine.count])
        }
    }

    @objc func takeTapped(_ call: CAPPluginCall) {
        let id = UserDefaults.standard.string(forKey: Self.tappedKey)
        UserDefaults.standard.removeObject(forKey: Self.tappedKey)
        call.resolve(["id": id ?? ""])
    }

    @objc func openSettings(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            if let url = URL(string: UIApplication.openSettingsURLString) { UIApplication.shared.open(url) }
            call.resolve()
        }
    }

    // MARK: Capacitor's notification router

    public func willPresent(notification: UNNotification) -> UNNotificationPresentationOptions {
        return [.banner, .list, .sound]
    }

    public func didReceive(response: UNNotificationResponse) {
        Self.remember(response)
        notifyListeners("tapped", data: [:])
    }
}
