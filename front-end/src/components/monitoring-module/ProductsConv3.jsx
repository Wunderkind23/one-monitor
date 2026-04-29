import { 
  SideBarComponent, MainPageComponent, HeaderComponent, 
  DashboardContentComponent, DashboardCard } from '../middleware.jsx'
  
  
  
  export default function ProductsConv3() {
  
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
                dashboardDataName="products-conv-3"
                themes={["#10B981", "#14B8A6"]}
                customizations={{
                    revenueSection: true,
                    trendLineFill: false,
                    subcategories:{
                        hasSubCategories:{
                            "SterlingPro": true,
                            "Switch Transfers": false
                        },
                        categories: {
                            "SterlingPro": ["Single", "Bulk"],
                            "Switch Transfers":[]
                        }
                    },
                    undelivered: {
                        type: "bar",
                        hasTabs: {
                            "SterlingPro": false,
                            "Switch Transfers": false,
                        },
                        tabData: {
                          "SterlingPro": {},
                          "Switch Transfers": {},
                        }
                    },
                  
                }}
              />
          </DashboardContentComponent>
        </MainPageComponent>
      </div>
    )
  }