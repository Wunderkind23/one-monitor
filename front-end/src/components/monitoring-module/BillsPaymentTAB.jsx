import { 
    SideBarComponent, MainPageComponent, HeaderComponent, 
    DashboardContentComponent, DashboardCard } from '../middleware.jsx'
  
  
  
  export default function BillsPaymentTAB() {
    return (
      <div className="flex h-screen bg-gray-100">
        {/* Main Content */}
        <MainPageComponent >
          {/* Top Header */}
          <HeaderComponent />
          {/* Dashboard Content */}
          <DashboardContentComponent> 
              <DashboardCard
                title="Bills Payment TAB"
                cardCount={3}
                dashboardDataName="bills-payment-tab"
                themes={["#56A2A2", "#B5A491", "#A38196"]}
                customizations={{
                  revenueSection: true,
                  trendLineFill: true,
                  subcategories:{
                    hasSubCategories:{
                        "IMAL Bills Payment": false,
                        "IMAL Airtime": false,
                        "IMAL Data": false
                    }
                  },
                  undelivered: {
                    type: "bar",
                    hasTabs: {
                      "IMAL Bills Payment": true,
                      "IMAL Airtime": true,
                      "IMAL Data": true
                    },
                    tabData: {
                      "IMAL Bills Payment": {"Undelivered":"status", "Others":"network"},
                      "IMAL Airtime": {"Undelivered":"status", "Others":"network"},
                      "IMAL Data": {"Undelivered":"status", "Others":"network"}
                    }
                  }

                }}
              />
          </DashboardContentComponent>
        </MainPageComponent>
      </div>
    )
  }