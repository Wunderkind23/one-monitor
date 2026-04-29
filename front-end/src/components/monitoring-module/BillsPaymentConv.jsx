import { 
    SideBarComponent, MainPageComponent, HeaderComponent, 
    DashboardContentComponent, DashboardCard } from '../middleware.jsx'
  
  
  
  export default function BillsPaymentConv() {
    return (
      <div className="flex h-screen bg-gray-100">
        {/* Main Content */}
        <MainPageComponent >
          {/* Top Header */}
          <HeaderComponent />
          {/* Dashboard Content */}
          <DashboardContentComponent> 
              <DashboardCard
                title="Bills Payment Conventional"
                cardCount={3}
                dashboardDataName="bills-payment-conv"
                themes={["#2596BE", "#32957D", "#F07C97"]}
                customizations={{
                  revenueSection: true,
                  trendLineFill: true,
                  subcategories:{
                    hasSubCategories:{
                        "USSD Data": false,
                        "USSD Airtime": false,
                        "Airtime": false
                    }
                  },
                  undelivered: {
                    type: "bar",
                    hasTabs: {
                      "USSD Data": true,
                      "USSD Airtime": true,
                      "Airtime": true
                    },
                    tabData: {
                      "USSD Data": {"Undelivered":"status", "Others":"network"},
                      "USSD Airtime": {"Undelivered":"status", "Others":"network"},
                      "Airtime": {"Undelivered":"status", "Others":"network"}
                    }
                  }

                }}
              />
          </DashboardContentComponent>
        </MainPageComponent>
      </div>
    )
  }