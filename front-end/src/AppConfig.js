const configuration = {
    "default-module":"monitoring/",
    "endpoints":{
        "oneMonitor_base_endpoint":{
            "dev":{
                "monitoring":"http://10.0.20.57:8105/dashboard/page/",
                "others": "http://10.0.20.57:8105/api/"
            },
            "prod":{
                "monitoring":"https://sterlingobservability-sterlingbankng.msappproxy.net/oneMonitor-api/dashboard/page/",
                "others": "https://sterlingobservability-sterlingbankng.msappproxy.net/oneMonitor-api/api/"
            }
        },
        "oneMonitor_api_paths":{
            "home-page": "nip_app",
            "nip-inward": "inward_app",
            "nip-outward": "outward_app",
            "bulk-payments": "bulk_app",
            "intrabank-conv": "intra_app",
            "intrabank-tab": "intra_app_imal",
            "bills-payment-conv": "bills_app",
            "bills-payment-tab": "bills_app2",
            "products-conv-1": "products_app",
            "products-conv-2": "products_app3",
            "products-conv-3": "products_app2",
            "products-tab-1": "imal_products_app",
            "products-tab-2": "imal_products_app2",
            "notifications-conv": "alert_app",
            "notifications-tab": "imal_alert_app",
            "fintech-notifications": "fintech_app",
            "third-party":"swift_app"
        },
        "authentication":{
            "dev":"http://172.20.150.180:8080/v2/auth/login",
            "prod":"https://sterlingobservability-sterlingbankng.msappproxy.net/auth-api/v2/auth/login"
        },
        "authentication2FA":{
            "dev":"http://172.20.150.180:8080/v2/auth/verify-token",
            "prod":"https://sterlingobservability-sterlingbankng.msappproxy.net/auth-api/v2/auth/verify-token"
        },
        "authorizeUser":{
            "dev":"http://172.20.150.180:8080/v1/authorization/module-permissions",
            "prod":"https://sterlingobservability-sterlingbankng.msappproxy.net/auth-api/v1/authorization/module-permissions"
        }

    },
    "thresholds":{
        "column-names":{
            "OneBank": 50,
            "USSD": 50,
            "SterlingPro": 50,
            "No App Id": 50,
            "ALL": 50,
            "Altbankv2": 50,
            "IMAL USSD": 50,
            "Avg. Del. time(s)":60,
            "Avg. Resp. time(s)": 5,
            "Avg. Cred. time(s)":5,
            "Pending (%)": 0.2,
            "Not Notified (%)": 0.02
        }
    }
    }


export default configuration;
