import UIKit
import Capacitor

class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        guard let windowScene = scene as? UIWindowScene else { return }

        window = UIWindow(windowScene: windowScene)
        // MainViewController, not CAPBridgeViewController — it registers the
        // app-local StillwaterWidget plugin. Capacitor builds the root VC here
        // programmatically and ignores Main.storyboard, so the subclass has to
        // be named explicitly or the plugin never reaches JS.
        window?.rootViewController = MainViewController()
        window?.makeKeyAndVisible()

        // opened by tapping a letter's notification: keep which one until the page asks
        if let response = connectionOptions.notificationResponse { StillwaterLettersPlugin.remember(response) }

        SceneDelegateProxy.shared.scene(scene, willConnectTo: session, options: connectionOptions)
    }

    func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
        SceneDelegateProxy.shared.scene(scene, openURLContexts: URLContexts)
    }

    func scene(_ scene: UIScene, continue userActivity: NSUserActivity) {
        SceneDelegateProxy.shared.scene(scene, continue: userActivity)
    }
}
