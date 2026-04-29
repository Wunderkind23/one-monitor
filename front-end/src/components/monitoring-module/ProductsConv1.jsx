import { 
  SideBarComponent, MainPageComponent, HeaderComponent, 
  DashboardContentComponent, DashboardCard } from '../middleware.jsx'
  
  
  
  export default function ProductsConv1() {
  
    return (
      <div className="flex h-screen bg-gray-100">
        {/* Main Content */}
        <MainPageComponent >
          {/* Top Header */}
          <HeaderComponent />
          {/* Dashboard Content */}
          <DashboardContentComponent> 
              <DashboardCard
                title="Conventional Digital Channels"
                cardCount={2}
                dashboardDataName="products-conv-1"
                themes={["#6608AC", "#4D2D00"]}
                customizations={{
                    revenueSection: true,
                    trendLineFill: false,
                    subcategories:{
                        hasSubCategories:{
                            "OneBank": false,
                            "USSD": false
                        }
                    },
                    undelivered: {
                        type: "bar",
                        hasTabs: {
                            "OneBank": false,
                            "USSD": false,
                        },
                        tabData: {
                          "OneBank": {},
                          "USSD": {},
                        }
                    },
                  
                }}
              />
          </DashboardContentComponent>
        </MainPageComponent>
      </div>
    )
  }