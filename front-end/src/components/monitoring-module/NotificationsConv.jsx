import { 
  SideBarComponent, MainPageComponent, HeaderComponent, 
  DashboardContentComponent, DashboardCard } from '../middleware.jsx'
  
  
  
  export default function NotificationsConv() {
  
    return (
      <div className="flex h-screen bg-gray-100">
        {/* Main Content */}
        <MainPageComponent >
          {/* Top Header */}
          <HeaderComponent />
          {/* Dashboard Content */}
          <DashboardContentComponent> 
              <DashboardCard
                title="Conventional Alerts"
                cardCount={2}
                dashboardDataName="notifications-conv"
                themes={["#3663E0", "#5D388E"]}
                customizations={{
                    revenueSection: false,
                    trendLineFill: true,
                    subcategories:{
                        hasSubCategories:{
                            "OTP": false,
                            "SMS": false
                        }
                    },
                    undelivered: {
                        type: "bar",
                        hasTabs: {
                            "OTP": false,
                            "SMS": false,
                        },
                        tabData: {
                          "OTP": {},
                          "SMS": {},
                        }
                    },
                  
                }}
              />
          </DashboardContentComponent>
        </MainPageComponent>
      </div>
    )
  }