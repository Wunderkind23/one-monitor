import { 
  SideBarComponent, MainPageComponent, HeaderComponent, 
  DashboardContentComponent, DashboardCard } from '../middleware.jsx'
  
  
  
  export default function ProductsTAB1() {
  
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
                dashboardDataName="products-tab-1"
                themes={["#624536", "#A0522D"]}
                customizations={{
                    revenueSection: true,
                    trendLineFill: false,
                    subcategories:{
                        hasSubCategories:{
                            "Altbank V2 Inter": false,
                            "Altbank V2 Intra": false
                        }
                    },
                    undelivered: {
                        type: "bar",
                        hasTabs: {
                            "Altbank V2 Inter": false,
                            "Altbank V2 Intra": false,
                        },
                        tabData: {
                          "Altbank V2 Inter": {},
                          "Altbank V2 Intra": {},
                        }
                    },
                  
                }}
              />
          </DashboardContentComponent>
        </MainPageComponent>
      </div>
    )
  }