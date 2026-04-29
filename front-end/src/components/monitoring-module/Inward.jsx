import { 
  SideBarComponent, MainPageComponent, HeaderComponent, 
  DashboardContentComponent, DashboardCard } from '../middleware.jsx'
  
  
  
  export default function Inward() {
    return (
      <div className="flex h-screen bg-gray-100">
        {/* Main Content */}
        <MainPageComponent >
          {/* Top Header */}
          <HeaderComponent />
          {/* Dashboard Content */}
          <DashboardContentComponent>
            <DashboardCard
                title="NIP Inward Transaction Types" 
                cardCount={3}
                dashboardDataName="nip-inward"
                themes={["#4068E1", "#008080", "#5839D2"]}
                customizations={{
                    revenueSection: false,
                    trendLineFill: false,
                    subcategories:{
                    hasSubCategories:{
                        "Inward Conventional": false,
                        "Inward Imal": false,
                        "Inward Fintech": false
                    }
                    },
                    undelivered: {
                    type: "table",
                    hasTabs: {
                        "Inward Conventional": true,
                        "Inward Imal": true,
                        "Inward Fintech": true
                    },
                    tabData: {
                        "Inward Conventional": {"Undelivered":"status", "Others":"status"},
                        "Inward Imal": {"Undelivered":"status", "Others":"status"},
                        "Inward Fintech": {"Undelivered":"status", "Others":"status"}
                    }
                    }

                }}
            />
          </DashboardContentComponent>
        </MainPageComponent>
      </div>
    )
  }