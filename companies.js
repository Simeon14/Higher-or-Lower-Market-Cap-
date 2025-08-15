// Expanded company database without market caps (will be fetched from API)
const companies = [
    // Technology Giants
    { name: "Apple Inc.", symbol: "AAPL", description: "Technology company that designs and manufactures consumer electronics, software, and online services", industry: "Technology" },
    { name: "Microsoft Corporation", symbol: "MSFT", description: "Multinational technology corporation that develops computer software, consumer electronics, and cloud services", industry: "Technology" },
    { name: "NVIDIA Corporation", symbol: "NVDA", description: "Designs and manufactures graphics processing units and system on a chip units for gaming, professional, and datacenter markets", industry: "Technology" },
    { name: "Alphabet Inc.", symbol: "GOOGL", description: "Multinational conglomerate specializing in Internet-related services including search, advertising, and cloud computing", industry: "Technology" },
    { name: "Amazon.com Inc.", symbol: "AMZN", description: "Multinational technology company focusing on e-commerce, cloud computing, digital streaming, and artificial intelligence", industry: "Technology" },
    { name: "Meta Platforms Inc.", symbol: "META", description: "Social media and technology company that develops social networking platforms and virtual reality technologies", industry: "Technology" },
    { name: "Tesla Inc.", symbol: "TSLA", description: "Electric vehicle and clean energy company that designs, manufactures, and sells electric vehicles and energy storage systems", industry: "Automotive" },
    { name: "Taiwan Semiconductor", symbol: "TSM", description: "Semiconductor contract manufacturing and design company, world's largest dedicated independent semiconductor foundry", industry: "Technology" },
    { name: "Oracle Corporation", symbol: "ORCL", description: "Multinational computer technology corporation that develops database software and cloud computing services", industry: "Technology" },
    { name: "Salesforce Inc.", symbol: "CRM", description: "Cloud-based software company providing customer relationship management service and enterprise cloud computing", industry: "Technology" },
    { name: "Advanced Micro Devices", symbol: "AMD", description: "Multinational semiconductor company that develops computer processors and related technologies", industry: "Technology" },
    { name: "Intel Corporation", symbol: "INTC", description: "Multinational corporation and technology company that designs and manufactures microprocessors and other semiconductor components", industry: "Technology" },
    { name: "Netflix Inc.", symbol: "NFLX", description: "Streaming entertainment service with TV series, documentaries and feature films across a wide variety of genres and languages", industry: "Media" },
    { name: "Adobe Inc.", symbol: "ADBE", description: "Multinational computer software company known for creative software, document management, and digital marketing tools", industry: "Technology" },
    { name: "Cisco Systems Inc.", symbol: "CSCO", description: "Multinational technology conglomerate that develops, manufactures and sells networking hardware, software, and telecommunications equipment", industry: "Technology" },
    { name: "ServiceNow Inc.", symbol: "NOW", description: "Cloud computing platform that helps companies manage digital workflows for enterprise operations", industry: "Technology" },
    { name: "Snowflake Inc.", symbol: "SNOW", description: "Cloud-based data-warehousing company that provides a data warehouse-as-a-service designed for the cloud", industry: "Technology" },
    { name: "CrowdStrike Holdings", symbol: "CRWD", description: "Cybersecurity technology company that provides cloud workload and endpoint security, threat intelligence, and cyberattack response services", industry: "Technology" },
    { name: "Palantir Technologies", symbol: "PLTR", description: "Public American software company that specializes in big data analytics and builds and deploys software platforms", industry: "Technology" },
    { name: "PayPal Holdings Inc.", symbol: "PYPL", description: "American multinational financial technology company operating an online payments system in the majority of countries", industry: "Financial Technology" },

    // Financial Services
    { name: "Berkshire Hathaway Inc.", symbol: "BRK-B", description: "Multinational conglomerate holding company with subsidiaries in insurance, energy, freight rail transportation, and retail", industry: "Conglomerate" },
    { name: "JPMorgan Chase & Co.", symbol: "JPM", description: "Multinational investment bank and financial services holding company offering investment banking and asset management", industry: "Financial Services" },
    { name: "Bank of America Corp.", symbol: "BAC", description: "Multinational investment bank and financial services holding company offering consumer banking and wealth management", industry: "Financial Services" },
    { name: "Wells Fargo & Company", symbol: "WFC", description: "Multinational financial services company offering banking, investment, mortgage, and consumer and commercial finance", industry: "Financial Services" },
    { name: "Goldman Sachs Group", symbol: "GS", description: "Multinational investment bank and financial services company offering investment banking, securities, and investment management", industry: "Financial Services" },
    { name: "Morgan Stanley", symbol: "MS", description: "Multinational investment bank and financial services company offering investment banking, securities, wealth management, and investment management", industry: "Financial Services" },
    { name: "American Express Company", symbol: "AXP", description: "Multinational financial services corporation specializing in payment card services, travel, and financial advisory services", industry: "Financial Services" },
    { name: "Visa Inc.", symbol: "V", description: "Multinational financial services corporation that facilitates electronic funds transfers through payment card transactions", industry: "Financial Services" },
    { name: "Mastercard Inc.", symbol: "MA", description: "Multinational financial services corporation that processes payments between banks and merchants for credit and debit cards", industry: "Financial Services" },
    { name: "Charles Schwab Corp.", symbol: "SCHW", description: "Multinational financial services company offering banking, commercial banking, investing, and wealth management services", industry: "Financial Services" },

    // Healthcare & Pharmaceuticals
    { name: "UnitedHealth Group", symbol: "UNH", description: "Diversified health care company offering health care products and insurance services", industry: "Healthcare" },
    { name: "Johnson & Johnson", symbol: "JNJ", description: "Multinational corporation that develops medical devices, pharmaceuticals, and consumer packaged goods", industry: "Healthcare" },
    { name: "Pfizer Inc.", symbol: "PFE", description: "Multinational pharmaceutical and biotechnology corporation that develops and produces medicines and vaccines", industry: "Pharmaceuticals" },
    { name: "AbbVie Inc.", symbol: "ABBV", description: "American publicly traded biopharmaceutical company founded in 2013 as a spin-off of Abbott Laboratories", industry: "Pharmaceuticals" },
    { name: "Merck & Co Inc.", symbol: "MRK", description: "Multinational pharmaceutical company that develops prescription medicines, vaccines, biologic therapies, and animal health products", industry: "Pharmaceuticals" },
    { name: "Bristol Myers Squibb", symbol: "BMY", description: "Multinational pharmaceutical company that develops, licenses, manufactures, markets, distributes and sells biopharmaceutical products", industry: "Pharmaceuticals" },
    { name: "Eli Lilly and Company", symbol: "LLY", description: "American pharmaceutical company that discovers, develops, manufactures, and markets pharmaceutical products", industry: "Pharmaceuticals" },
    { name: "Thermo Fisher Scientific", symbol: "TMO", description: "Multinational biotechnology company that provides scientific instrumentation, reagents and consumables, and software and services", industry: "Healthcare" },
    { name: "Danaher Corporation", symbol: "DHR", description: "Multinational conglomerate with focus on life sciences, diagnostics, and environmental and applied solutions", industry: "Healthcare" },
    { name: "Moderna Inc.", symbol: "MRNA", description: "Biotechnology company focused on drug discovery, drug development, and vaccine technologies based on messenger RNA", industry: "Biotechnology" },

    // Consumer & Retail
    { name: "Walmart Inc.", symbol: "WMT", description: "Multinational retail corporation that operates a chain of hypermarkets, discount department stores, and grocery stores", industry: "Retail" },
    { name: "The Home Depot Inc.", symbol: "HD", description: "Home improvement retailer selling tools, construction products, appliances, and services", industry: "Retail" },
    { name: "Costco Wholesale Corp.", symbol: "COST", description: "Multinational corporation which operates a chain of membership-only big-box retail stores", industry: "Retail" },
    { name: "Target Corporation", symbol: "TGT", description: "General merchandise retailer offering clothing, electronics, home goods, and grocery items", industry: "Retail" },
    { name: "Lowe's Companies Inc.", symbol: "LOW", description: "American retail company specializing in home improvement hardware, appliances, and building materials", industry: "Retail" },
    { name: "The Coca-Cola Company", symbol: "KO", description: "Multinational beverage corporation that manufactures, markets, and sells nonalcoholic beverage concentrates and syrups", industry: "Consumer Goods" },
    { name: "PepsiCo Inc.", symbol: "PEP", description: "Multinational food, snack, and beverage corporation with complementary food and beverage portfolio", industry: "Consumer Goods" },
    { name: "Procter & Gamble Co.", symbol: "PG", description: "Multinational consumer goods corporation specializing in personal health, personal care and hygiene products", industry: "Consumer Goods" },
    { name: "Nike Inc.", symbol: "NKE", description: "Multinational corporation that designs, develops, manufactures, and markets footwear, apparel, equipment, and accessories", industry: "Consumer Goods" },
    { name: "McDonald's Corporation", symbol: "MCD", description: "Fast food restaurant chain serving hamburgers, chicken, french fries, breakfast items, soft drinks, milkshakes, and desserts", industry: "Food & Beverage" },
    { name: "Starbucks Corporation", symbol: "SBUX", description: "Multinational chain of coffeehouses and roastery reserves that serves hot and cold drinks, whole-bean coffee, and snacks", industry: "Food & Beverage" },

    // Energy & Industrial
    { name: "ExxonMobil Corporation", symbol: "XOM", description: "Multinational oil and gas corporation engaged in the exploration, production, transportation, and sale of crude oil and natural gas", industry: "Energy" },
    { name: "Chevron Corporation", symbol: "CVX", description: "Multinational energy corporation engaged in every aspect of the oil, natural gas, and geothermal energy industries", industry: "Energy" },
    { name: "ConocoPhillips", symbol: "COP", description: "Multinational corporation engaged in hydrocarbon exploration and production with operations and activities in 17 countries", industry: "Energy" },
    { name: "NextEra Energy Inc.", symbol: "NEE", description: "Electric power and energy infrastructure company with regulated utility operations in Florida and competitive energy operations", industry: "Utilities" },
    { name: "General Electric Co.", symbol: "GE", description: "Multinational conglomerate operating in aviation, power, renewable energy, digital industry, additive manufacturing, and venture capital", industry: "Industrial" },
    { name: "Caterpillar Inc.", symbol: "CAT", description: "Fortune 100 corporation that designs, develops, engineers, manufactures, markets and sells machinery, engines, financial products and insurance", industry: "Industrial" },
    { name: "Boeing Company", symbol: "BA", description: "Multinational corporation that designs, manufactures, and sells airplanes, rotorcraft, rockets, satellites, and telecommunications equipment", industry: "Aerospace" },
    { name: "3M Company", symbol: "MMM", description: "Multinational conglomerate corporation operating in industry, worker safety, US health care, and consumer goods", industry: "Industrial" },
    { name: "Honeywell International", symbol: "HON", description: "Multinational conglomerate corporation that produces commercial and consumer products, engineering services and aerospace systems", industry: "Industrial" },

    // Communication & Media
    { name: "Verizon Communications", symbol: "VZ", description: "Multinational telecommunications conglomerate offering wireless and wireline communications services", industry: "Telecommunications" },
    { name: "AT&T Inc.", symbol: "T", description: "Multinational conglomerate holding company that provides telecommunications, media, and technology services", industry: "Telecommunications" },
    { name: "Comcast Corporation", symbol: "CMCSA", description: "Telecommunications conglomerate that provides cable television, internet, telephone, and wireless services", industry: "Telecommunications" },
    { name: "Walt Disney Company", symbol: "DIS", description: "Multinational mass media and entertainment conglomerate operating theme parks, film studios, and television networks", industry: "Entertainment" },

    // Real Estate & REITs
    { name: "American Tower Corp.", symbol: "AMT", description: "Real estate investment trust that owns and operates wireless and broadcast communications infrastructure", industry: "Real Estate" },
    { name: "Prologis Inc.", symbol: "PLD", description: "Real estate investment trust focused on logistics real estate including warehouses, distribution centers, and fulfillment centers", industry: "Real Estate" },
    { name: "Crown Castle Inc.", symbol: "CCI", description: "Real estate investment trust that provides shared wireless infrastructure including cell towers and small cells", industry: "Real Estate" },

    // Transportation & Logistics
    { name: "FedEx Corporation", symbol: "FDX", description: "Multinational delivery services company providing transportation, e-commerce and business services", industry: "Transportation" },
    { name: "United Parcel Service", symbol: "UPS", description: "Multinational shipping and logistics company offering package delivery and specialized transportation services", industry: "Transportation" },
    { name: "Union Pacific Corp.", symbol: "UNP", description: "Freight-hauling railroad that operates 8,300 locomotives over 32,200 miles of track in 23 western U.S. states", industry: "Transportation" },

    // Other Notable Companies
    { name: "Shopify Inc.", symbol: "SHOP", description: "Multinational e-commerce company that provides proprietary platform for online stores and retail point-of-sale systems", industry: "E-commerce" },
    { name: "Zoom Video Communications", symbol: "ZM", description: "Communications technology company that provides videotelephony and online chat services through a cloud-based peer-to-peer software platform", industry: "Technology" },
    { name: "DocuSign Inc.", symbol: "DOCU", description: "Company that provides electronic signature technology and digital transaction management services", industry: "Technology" },
    { name: "Square Inc.", symbol: "SQ", description: "Financial services and digital payments company that provides point-of-sale solutions and mobile payment services", industry: "Financial Technology" },
    { name: "Roku Inc.", symbol: "ROKU", description: "Company that manufactures digital media players for video streaming and provides advertising-based video on demand", industry: "Media" },
    { name: "Peloton Interactive", symbol: "PTON", description: "Exercise equipment and media company that provides indoor cycling and treadmill products with streaming fitness classes", industry: "Consumer Goods" },
    { name: "Beyond Meat Inc.", symbol: "BYND", description: "Food company that produces plant-based meat substitutes including burgers, sausages, and chicken strips", industry: "Food & Beverage" },
    { name: "Airbnb Inc.", symbol: "ABNB", description: "Online marketplace for short-term homestays and experiences in various countries and regions", industry: "Technology" },
    { name: "Uber Technologies", symbol: "UBER", description: "Multinational ride-hailing company offering vehicles for hire, food delivery, and freight transport", industry: "Transportation" },
    { name: "Lyft Inc.", symbol: "LYFT", description: "Ride-sharing company that develops, markets, and operates a mobile app offering car rides, scooters, and bike-sharing systems", industry: "Transportation" }
];
