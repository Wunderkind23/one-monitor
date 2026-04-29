import { 
  SideBarComponent, MainPageComponent, HeaderComponent, 
  DashboardContentComponent, DashboardCard } from '../middleware.jsx'
  
  
  export default function Outward() {
    return (
      <div className="flex h-screen bg-gray-100">
        {/* Main Content */}
        <MainPageComponent >
          {/* Top Header */}
          <HeaderComponent />
          {/* Dashboard Content */}
          <DashboardContentComponent>
            <DashboardCard
                title="New NIP Outward Transaction Types" 
                cardCount={3}
                dashboardDataName="nip-outward"
                themes={["#4068E1", "#008080", "#470D92"]}
                customizations={{
                    revenueSection: false,
                    trendLineFill: false,
                    subcategories:{
                    hasSubCategories:{
                        "Outward Conventional": false,
                        "Outward IMAL": false,
                        "Outward Branch": false
                    }
                    },
                    undelivered: {
                    type: "table",
                    hasTabs: {
                        "Outward Conventional": true,
                        "Outward IMAL": true,
                        "Outward Branch": true
                    },
                    tabData: {
                        "Outward Conventional": {"Undelivered":"status", "Others":"bank"},
                        "Outward IMAL": {"Undelivered":"status", "Others":"bank"},
                        "Outward Branch": {"Undelivered":"status", "Others":"bank"}
                    }
                    }

                }}
            />
          </DashboardContentComponent>
        </MainPageComponent>
      </div>
    )
  }