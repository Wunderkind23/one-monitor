import { 
  SideBarComponent, MainPageComponent, HeaderComponent, 
  DashboardContentComponent, DashboardCard } from '../middleware.jsx'
  
  
  
  export default function ProductsTAB2() {
  
    return (
      <div className="flex h-screen bg-gray-100">
        {/* Main Content */}
        <MainPageComponent >
          {/* Top Header */}
          <HeaderComponent />
          {/* Dashboard Content */}
          <DashboardContentComponent> 
              <DashboardCard
                title="TAB Digital Channels"
                cardCount={2}
                dashboardDataName="products-tab-2"
                themes={["#627D8C", "#9F4B46"]}
                customizations={{
                    revenueSection: true,
                    trendLineFill: false,
                    subcategories:{
                        hasSubCategories:{
                            "IMAL USSD": false,
                            "Altpro V2": false
                        }
                    },
                    undelivered: {
                        type: "bar",
                        hasTabs: {
                            "IMAL USSD": false,
                            "Altpro V2": false,
                        },
                        tabData: {
                          "IMAL USSD": {},
                          "Altpro V2": {},
                        }
                    },
                  
                }}
              />
          </DashboardContentComponent>
        </MainPageComponent>
      </div>
    )
  }