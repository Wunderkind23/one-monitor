import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Chart from 'react-apexcharts';
import 'react-loading-skeleton/dist/skeleton.css';
import { useGetDataOthers } from "../../hooks/useGetData.js";
import { useAuth } from "../../hooks/useAuth.jsx";
import Unauthorised from "../UnAuthorised.jsx";
import Toaster from "../toaster.jsx";
import { MainPageComponent, CountdownTimer } from '../middleware.jsx';



function getStatusTrendOptions(seriesData){
    const options = {
        chart: {
        type: "bar",
        height: 120,
        toolbar: {
            show: false,
        },
        animations: {
            enabled: false,
            animateGradually: {
                enabled: false
            },
            dynamicAnimation: {
                enabled: false
            }
        }
        },
        plotOptions: {
        bar: {
            columnWidth: "95%",
            distributed: true, // This allows different colors for each bar
            borderRadius: 1.5,
        },
        },
        colors: seriesData.map((item) => (item.frequency == 0? "#23D08E": item.frequency > 0 && item.frequency < 3? "#FFC531":"#F03942")),
        dataLabels: {
        enabled: false,
        },
        legend: {
        show: false,
        },
        xaxis: {
        categories: seriesData.map((item) => (item.time_string)),
        labels: {
            show: false
        },
        axisBorder: {
            show: false,
        },
        axisTicks: {
            show: false,
        },
        },
        yaxis: {
        show: false,
        min: 0,
        max: 1,
        },
        grid: {
        show: false,
        },
        tooltip: {
            custom: ({ series, seriesIndex, dataPointIndex, w }) => {
            const data = seriesData[dataPointIndex]
            return `
                <div style="padding: 10px; background: white; border: 1px solid #e2e8f0; border-radius: 6px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
                <div style="font-weight: 600; margin-bottom: 4px;">Hour: ${data.time_string}</div>
                <div style="font-size: 14px; margin-bottom: 2px;">
                    <span style="display: inline-block; width: 12px; height: 12px; background-color: ${data.frequency <= 1? "#23D08E": data.frequency > 1 && data.frequency < 3? "#FFC531":"#F03942"}; border-radius: 2px; margin-right: 8px;"></span>
                    Frequency: ${data.frequency}
                </div>
                <div style="font-size: 14px;">Status: ${data.frequency == 0? "Transient": data.frequency > 0 && data.frequency < 3? "Warning":"Incident"}</div>
                </div>
            `
            },
        }
    }

  return options;
}
  

function CustomHeaderComponent (){
    const { user } = useAuth();
    let [firstName, lastName] = [" ", " "]
    try{
        [firstName, lastName] = user.split('@')[0].split('.')
    }catch (err) {
        [firstName, lastName] = [" ", " "]
    }
    const userName = firstName + '. ' + lastName[0]
      return (
        <>
          <header className="bg-white border-b px-5 py-1 mt-2 mb-2 rounded-lg">
            <div className="flex-col space-y-1 mt-1 py-1  sm:flex sm:flex-row sm:items-center sm:px-6 md:py-1">
              <div className="flex items-center">
                <div className="h-6 w-6 text-gray-500">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <rect x="3" y="3" width="7" height="7" />
                        <rect x="14" y="3" width="7" height="7" />
                        <rect x="14" y="14" width="7" height="7" />
                        <rect x="3" y="14" width="7" height="7" />
                    </svg>
                </div>
                <div className="ml-2">
                    <h1 className="text-sm font-medium">Service Status</h1>
                </div>
              </div>
              <div className="flex ml-auto sm:items-center">
                <div className="text-sm text-gray-500">Welcome, {userName}</div>
              </div>
            </div>
          </header>
        </>
      )
}


function CustomLoader ( {  } ) {
    
    return (
        <div className="flex mt-12 items-center justify-center bg-white">
            <div className={"w-24 h-24 border-4 border-blue-300 border-t-transparent rounded-full animate-spin"}></div>
        </div>
    );
};
    

function CustomDashboardComponent ( {children} ) {
    return (
        <>
        <main className="flex-1 px-6 py-2 bg-white">
            {children}
        </main>
        </>
    )
}

function SearchBarComponent (){
    return (
        <>
        <label htmlFor="default-search" className="mb-2 text-sm font-medium text-gray-900 sr-only">Search</label>
        <div className="relative mt-8 mb-6 flex align-center gap-x-2 w-full md:max-w-xs mx-auto">
            <div className="absolute inset-y-0 start-0 flex items-center ps-2 pointer-events-none">
                <svg className="w-4 h-4 text-gray-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
                </svg>
            </div>
            <input type="search" id="default-search" className="block w-full p-3 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50" 
            placeholder="Enter service name..." required />
        </div>
        </>
    )
}

function OngoingIncidentComp (props) {
    const platforms = props.data[0]["current-incidents"]["platforms"]
    const platformStatuses = props.data[0]["current-incidents"]["incident_status"]

    return (
        <> 
            <div className="flex flex-wrap gap-4 p-4 ml-4 sm:ml-6 mx-auto">
                {
                    platforms.map((eachPlatform, platformIndex)=>(
                        <div key={eachPlatform} className={platformStatuses[platformIndex]=='Yes'? "flex break-all bg-red-700 w-28 h-28 py-2 px-3 items-center text-center text-gray-100 font-medium text-xs": 
                        "flex break-all bg-green-700 w-28 h-28 py-2 px-3 items-center text-center text-gray-100 font-medium text-xs"}
                        >
                            {eachPlatform}
                        </div>
                    ))
                }
            </div>
        </>
    )
}

function IncidentTrendComp (props) {
    const platforms = Object.keys(props.data[0]["incidents-trend"])
    
    return (
        <> 
        <div className="w-full">
            {
                platforms.map((eachPlatform, platformIndex)=>(
                <>
                <h5 className="mt-4 mb-0 text-sm font-semibold">{eachPlatform}</h5>
                <Chart
                    className="mt-[-1.56rem] ml-[-1.3rem]"
                    type="bar"
                    options={getStatusTrendOptions( props.data[0]["incidents-trend"][eachPlatform] )}
                    series={
                        [
                            {
                                name: "Trend",
                                data: (props.data[0]["incidents-trend"][eachPlatform]).map((item)=>(item.height))
                            }
                        ]
                    } 
                    height={120} />
                <hr className=""></hr>
                </>
                ))
            }
        </div>
        </>
    )
    
}

function DynamicHeader( { headerDesc }) {
    return (
        <>
        <div className="mb-3 border-b">
            {headerDesc}
        </div>
        </>
    )
}



export function ServiceStatus(props) {
    const navigate = useNavigate();
    const pathName = 'getServiceStatus'
    const {
        modulePermissions,
        pageData, 
        filteredData, 
        setFilteredData,
        isLoadingAll,
        authRetrying,
        authRetryCount,
        retrying, 
        retryCount, 
        error
    } = useGetDataOthers(pathName);
    const [searchParam, setSearchParam] = useState('');
    const [searchSpinner, setSearchSpinner] = useState(false);
    const locationSearch = useLocation().search
    const useQuery = () => new URLSearchParams(locationSearch);
    const [isToggled, setIsToggled] = useState(()=>{
        const viewUrlStateStr = useQuery().get('ChangeView')
        const viewUrlStateBool = viewUrlStateStr === 'true'? true: false
        return viewUrlStateBool
    });

    const updateQueryParams = (params) => {
        const searchParams = new URLSearchParams(params);
        navigate(`?${searchParams.toString()}`, { replace: true });
    };

    const filterArrayBySearchString = (arr, searchStr) => {
        return arr.filter(item => {
          const lowerItem = item.toLowerCase();
          return lowerItem.includes(searchStr.toLowerCase());
        });
      }
      

    const filterData = () => {
        if (searchParam !== ''){
            const incidentPlatforms = Object.keys(pageData[0]["incidents-trend"])
            const filteredPlatforms = filterArrayBySearchString(incidentPlatforms, searchParam)
            // console.log(filteredPlatforms)
            const reducedData = [
                {
                    "current-incidents": pageData[0]["current-incidents"]["platforms"].reduce((acc, platform, index) => {
                        if (filteredPlatforms.includes(platform)) {
                          acc.platforms.push(platform);
                          acc.incident_status.push(pageData[0]["current-incidents"].incident_status[index]);
                        }
                        return acc;
                      }, { platforms: [], incident_status: [] }),
                    
                    "incidents-trend": Object.fromEntries(
                        Object.entries(pageData[0]["incidents-trend"]).filter(([key]) => filteredPlatforms.includes(key)) // has a different structure from current-incidents
                    )
                    
                }
            ]
            setFilteredData(reducedData)
        }
        else{ setFilteredData(pageData) }

       setSearchSpinner(false) 
    }
    
    useEffect(() => {
        filterData();
    }, [searchParam]);

    if (error!='' && !error.includes('Auth')) {
        return (
            <>
            <div className="flex h-screen bg-gray-100">
                {/* Sidebar */}
                {/* <SideBarComponent /> */}
                {/* Main Content */}
                <MainPageComponent >
                    {/* Top Header */}
                    <CustomHeaderComponent />
                    {/* Dashboard Content */}
                    <CustomDashboardComponent> 
                        <SearchBarComponent />
                        {/* Toggle view */}
                        <div className="w-full mb-6">    
                            <label className="flex justify-center w-full inline-flex lg:mt-0 items-center">
                                <span className="mr-3 text-md font-medium text-gray-600">
                                    change view
                                </span>
                                <input type="checkbox" value="" checked={isToggled} className="sr-only peer" readOnly/>
                                <div className="relative w-11 h-6 bg-gray-200 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600">
                                </div>
                            </label>
                        </div>
                        <DynamicHeader headerDesc={isToggled? 'Service Status Trend': 'Ongoing Incidents (Last 15 mins)'} />
                        <div className="h-[36rem] md:h-[28rem] overflow-y-auto">
                            <div className='grid'>
                                <div className="px-4 pt-30 md:pt-24">
                                <div className="flex flex-col justify-center mt-8 text-sm leading-normal text-indigo-800">
                                    <div className= 'text-3xl font-black leading-10 mb-2'>Error:</div>
                                    <p className='text-2xl font-light leading-normal mb-2'>
                                        {error + ' after 3 retries'}
                                    </p>
                                    <CountdownTimer initialSeconds={15}/>
                                </div>
                                </div>
                            </div> 
                        </div>
                    </CustomDashboardComponent>
                </MainPageComponent>
            </div>
            </>
        )
    } else if (isLoadingAll && (retrying!==null || authRetrying!==null)) {
        return (
          <>
            <Toaster key={retrying===null? authRetryCount: retryCount} title={"Error"} message={retrying===null? authRetrying: retrying} variant={"error"}/>
            <div className="flex h-screen bg-gray-100">
                {/* Sidebar */}
                {/* <SideBarComponent /> */}
                {/* Main Content */}
                <MainPageComponent >
                    {/* Top Header */}
                    <CustomHeaderComponent />
                    {/* Dashboard Content */}
                    <CustomDashboardComponent> 
                        <SearchBarComponent />
                        {/* Toggle view */}
                        <div className="w-full mb-6">    
                            <label className="flex justify-center w-full inline-flex lg:mt-0 items-center">
                                <span className="mr-3 text-md font-medium text-gray-600">
                                    change view
                                </span>
                                <input type="checkbox" value="" checked={isToggled} className="sr-only peer" readOnly/>
                                <div className="relative w-11 h-6 bg-gray-200 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600">
                                </div>
                            </label>
                        </div>
                        <DynamicHeader headerDesc={isToggled? 'Service Status Trend': 'Ongoing Incidents (Last 15 mins)'} />
                        <CustomLoader  />
                    </CustomDashboardComponent>
                </MainPageComponent>
            </div>   
          </>       
        )
    } else if (isLoadingAll && (retrying===null || authRetrying===null)) {
      return (
            <div className="flex h-screen bg-gray-100">
                {/* Sidebar */}
                {/* <SideBarComponent /> */}
                {/* Main Content */}
                <MainPageComponent >
                    {/* Top Header */}
                    <CustomHeaderComponent />
                    {/* Dashboard Content */}
                    <CustomDashboardComponent> 
                        <SearchBarComponent />
                        {/* Toggle view */}
                        <div className="w-full mb-6">    
                            <label className="flex justify-center w-full inline-flex lg:mt-0 items-center">
                                <span className="mr-3 text-md font-medium text-gray-600">
                                    change view
                                </span>
                                <input type="checkbox" value="" checked={isToggled} className="sr-only peer" readOnly/>
                                <div className="relative w-11 h-6 bg-gray-200 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600">
                                </div>
                            </label>
                        </div>
                        <DynamicHeader headerDesc={isToggled? 'Service Status Trend': 'Ongoing Incidents (Last 15 mins)'} />
                        <CustomLoader />
                    </CustomDashboardComponent>
                </MainPageComponent>
            </div>             
      )
  } else if (pageData.length > 0) {
        return (
            modulePermissions.ServiceStatus?.includes("view")?
            <div className="flex h-screen bg-gray-100">
                {/* Sidebar */}
                {/* <SideBarComponent /> */}
                {/* Main Content */}
                <MainPageComponent >
                    {/* Top Header */}
                    <CustomHeaderComponent />
                    {/* Dashboard Content */}
                    <CustomDashboardComponent> 
                        {/* <SearchBarComponent /> */}
                        <label htmlFor="default-search" className="mb-2 text-sm font-medium text-gray-900 sr-only">Search</label>
                        <div className={ searchSpinner? 'relative mt-8 mb-6 flex align-center gap-x-2 w-full md:max-w-xs mx-auto loading' : 'relative mt-8 mb-6 flex align-center gap-x-2 w-full md:max-w-xs mx-auto' } 
                            id="SearchBar" 
                         >
                            <div className="absolute inset-y-0 start-0 flex items-center ps-2 pointer-events-none">
                                <svg className="w-4 h-4 text-gray-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
                                </svg>
                            </div>
                            <input type="text" id="default-search"
                                value={searchParam}
                                className="block w-full p-3 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50" 
                                placeholder="Enter service name..." required 
                                onChange={ (e) => {setSearchParam(e.target.value); setSearchSpinner(true);} }
                            />
                            <div className="absolute inset-y-0 end-0 flex items-center pe-3">
                                <div className="search-spinner"></div>
                            </div>
                            
                        </div>
                        {/* Toggle view */}
                        <div className="w-full mb-6">    
                            <label className="flex justify-center w-full inline-flex lg:mt-0 items-center">
                                <span className="mr-3 text-md font-medium text-gray-600">
                                    change view
                                </span>
                                <input type="checkbox" value="" checked={isToggled} className="sr-only peer" onChange={ ()=>{setIsToggled(!isToggled); updateQueryParams({'ChangeView': !isToggled});} }/>
                                <div className="relative w-11 h-6 bg-gray-200 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600">
                                </div>
                            </label>
                        </div>
                        <DynamicHeader headerDesc={isToggled? 'Service Status Trend': 'Ongoing Incidents (Last 15 mins)'} />
                        <div className="h-[36rem] md:h-[28rem] overflow-y-auto">
                            {
                                isToggled?
                                <IncidentTrendComp data={filteredData} />:
                                <OngoingIncidentComp data={filteredData} />

                            }
                        </div>
                    </CustomDashboardComponent>
                </MainPageComponent>
            </div> :
            
            <Unauthorised message={error} />
        )
    }
}