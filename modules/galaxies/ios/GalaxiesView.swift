import ExpoModulesCore
import WebKit

// This view will be used as a native component. Make sure to inherit from `ExpoView`
// to apply the proper styling (e.g. border radius and shadows).
class GalaxiesView: ExpoView {
    let boxView = UIView()
    let label = UILabel()
    let webView = WKWebView()
  
    required init(appContext: AppContext? = nil) {
        super.init(appContext: appContext)
        clipsToBounds = true
        boxView.backgroundColor = .red
        boxView.layer.cornerRadius = 10
        boxView.layer.masksToBounds = true
        
        // Add Label to the view
        label.frame = CGRect(x: 0, y: 0, width: 200, height: 200)
        label.textColor = .white
        label.textAlignment = .center
        label.font = UIFont(name: "HelveticaNeue-Bold", size: 14.0)

        boxView.addSubview(label)
        boxView.addSubview(webView)
        
        addSubview(boxView)
    }
    
    override func layoutSubviews() {
      boxView.frame = bounds
      webView.frame = bounds
    }
}