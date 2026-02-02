package expo.modules.galaxies

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import java.net.URL

class GalaxiesModule : Module() {
  
  override fun definition() = ModuleDefinition {
    Name("Galaxies")
    
    Function("getDeviceInfo") {
      val deviceModel = android.os.Build.MODEL ?: "Unknown"
      val appVersion = try {
        val packageInfo = appContext.reactContext?.packageManager?.getPackageInfo(appContext.reactContext?.packageName ?: "", 0)
        packageInfo?.versionName ?: "Unknown"
      } catch (e: Exception) {
        "Unknown"
      }
      mapOf("deviceModel" to deviceModel, "appVersion" to appVersion)
    }
  }
}
