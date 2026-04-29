import { 
    SideBarComponent, MainPageComponent, HeaderComponent, 
   DashboardContentComponent, DashboardCard } from '../middleware.jsx'
  
  
  
  export default function NotificationsTAB() {
  
    return (
      <div className="flex h-screen bg-gray-100">
        {/* Main Content */}
        <MainPageComponent >
          {/* Top Header */}
          <HeaderComponent />
          {/* Dashboard Content */}
          <DashboardContentComponent> 
              <DashboardCard
                title="TAB Alerts"
                cardCount={3}
                dashboardDataName="notifications-tab"
                themes={["#C71384", "#5F4845", "#867000"]}
                customizations={{
                    revenueSection: false,
                    trendLineFill: true,
                    subcategories:{
                        hasSubCategories:{
                            "IMAL OTP Alerts": false,
                            "IMAL SMS Alerts": false,
                            "IMAL Non-Txn Alerts": false
                        }
                    },
                    undelivered: {
                        type: "bar",
                        hasTabs: {
                            "IMAL OTP Alerts": false,
                            "IMAL SMS Alerts": false,
                            "IMAL Non-Txn Alerts": false
                        },
                        tabData: {
                          "IMAL OTP Alerts": {},
                          "IMAL SMS Alerts": {},
                          "IMAL Non-Txn Alerts": {}
                        }
                    },
                  
                }}
              />
          </DashboardContentComponent>
        </MainPageComponent>
      </div>
    )
  }