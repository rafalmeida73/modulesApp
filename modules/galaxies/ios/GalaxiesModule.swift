import ExpoModulesCore

public class GalaxiesModule: Module {

  public func definition() -> ModuleDefinition {
    Name("Galaxies")

    Function("getDeviceInfo") { () -> [String: String] in 
      return [
        "deviceModel": UIDevice.current.model,
        "appVersion": Bundle.main.infoDictionary?["CFBundleShortVersionString"] as? String ?? "Unknown"
      ]
    }
  }
}
