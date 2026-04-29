import { 
  SideBarComponent, MainPageComponent, HeaderComponent, 
  DashboardContentComponent, DashboardCard } from '../middleware.jsx'
  
  
  
  export default function ProductsConv2() {
  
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
                dashboardDataName="products-conv-2"
                themes={["#690DAD", "#45007C"]}
                customizations={{
                    revenueSection: true,
                    trendLineFill: false,
                    subcategories:{
                        hasSubCategories:{
                            "Banca Intrabank": false,
                            "Banca Interbank": false
                        }
                    },
                    undelivered: {
                        type: "bar",
                        hasTabs: {
                            "Banca Intrabank": false,
                            "Banca Interbank": false,
                        },
                        tabData: {
                          "Banca Intrabank": {},
                          "Banca Interbank": {},
                        }
                    },
                  
                }}
              />
          </DashboardContentComponent>
        </MainPageComponent>
      </div>
    )
  }