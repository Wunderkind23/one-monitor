import { 
    SideBarComponent, MainPageComponent, HeaderComponent, 
    DashboardContentComponent, DashboardCard } from '../middleware.jsx'
  
  
  
  export default function BulkPayments() {
  
    return (
      <div className="flex h-screen bg-gray-100">
        {/* Main Content */}
        <MainPageComponent >
          {/* Top Header */}
          <HeaderComponent />
          {/* Dashboard Content */}
          <DashboardContentComponent> 
              <DashboardCard
                title="Bulk Payments"
                cardCount={2}
                dashboardDataName="bulk-payments"
                themes={["#007BFF", "#F47F5A"]}
                customizations={{
                    revenueSection: false,
                    trendLineFill: false,
                    subcategories:{
                        hasSubCategories:{
                            "RTGS": false,
                            "NAPS": false
                        }
                    },
                    undelivered: {
                        type: "bar",
                        hasTabs: {
                            "RTGS": false,
                            "NAPS": false,
                        },
                        tabData: {
                          "RTGS": {},
                          "NAPS": {},
                        }
                    },
                  
                }}
              />
          </DashboardContentComponent>
        </MainPageComponent>
      </div>
    )
  }