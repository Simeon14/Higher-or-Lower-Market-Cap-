// Yahoo Finance API configuration
const YAHOO_FINANCE_API_BASE = 'https://query1.finance.yahoo.com/v8/finance/chart';

// Market cap cache to avoid repeated API calls
const marketCapCache = new Map();

class HigherLowerGame {
    constructor() {
        this.score = 0;
        this.currentLeftCompany = null;
        this.currentRightCompany = null;
        this.usedCompanies = new Set();
        this.isAnimating = false;
        
        this.initializeElements();
        this.setupEventListeners();
        this.startNewGame();
    }
    
    initializeElements() {
        this.scoreElement = document.getElementById('score');
        this.leftCard = document.getElementById('leftCard');
        this.rightCard = document.getElementById('rightCard');
        this.leftCompanyName = document.getElementById('leftCompanyName');
        this.leftCompanyDescription = document.getElementById('leftCompanyDescription');
        this.leftCompanyIndustry = document.getElementById('leftCompanyIndustry');
        this.leftMarketCap = document.getElementById('leftMarketCap');
        this.rightCompanyName = document.getElementById('rightCompanyName');
        this.rightCompanyDescription = document.getElementById('rightCompanyDescription');
        this.rightCompanyIndustry = document.getElementById('rightCompanyIndustry');
        this.rightMarketCap = document.getElementById('rightMarketCap');
        this.rightLoading = document.getElementById('rightLoading');
        this.guessButtons = document.getElementById('guessButtons');
        this.higherBtn = document.getElementById('higherBtn');
        this.lowerBtn = document.getElementById('lowerBtn');
        this.result = document.getElementById('result');
        this.resultIcon = document.getElementById('resultIcon');
        this.gameOver = document.getElementById('gameOver');
        this.finalScore = document.getElementById('finalScore');
        this.playAgainBtn = document.getElementById('playAgainBtn');
    }
    
    setupEventListeners() {
        this.higherBtn.addEventListener('click', () => this.makeGuess('higher'));
        this.lowerBtn.addEventListener('click', () => this.makeGuess('lower'));
        this.playAgainBtn.addEventListener('click', () => this.startNewGame());
    }
    
    async startNewGame() {
        this.score = 0;
        this.usedCompanies.clear();
        this.isAnimating = false;
        this.gameOver.classList.add('hidden');
        this.result.classList.add('hidden');
        this.updateScore();
        await this.initializeFirstRound();
    }
    
    async initializeFirstRound() {
        try {
            // Pick first company for left side
            this.currentLeftCompany = this.getRandomCompany();
            this.usedCompanies.add(this.currentLeftCompany.name);
            
            // Get market cap for left company
            this.currentLeftCompany.marketCap = await this.fetchMarketCap(this.currentLeftCompany.symbol);
            
            // Pick second company for right side
            this.currentRightCompany = this.getRandomCompany();
            this.usedCompanies.add(this.currentRightCompany.name);
            
            this.updateLeftCompany();
            this.updateRightCompany();
            
            // Preload right company's market cap in background
            this.preloadRightCompanyMarketCap();
            
            this.showGuessButtons();
        } catch (error) {
            console.error('Error initializing game:', error);
            this.handleAPIError();
        }
    }
    
    getRandomCompany() {
        let availableCompanies = companies.filter(company => 
            !this.usedCompanies.has(company.name)
        );
        
        if (availableCompanies.length === 0) {
            // Reset used companies if we've used them all
            this.usedCompanies.clear();
            availableCompanies = companies;
        }
        
        const randomIndex = Math.floor(Math.random() * availableCompanies.length);
        return { ...availableCompanies[randomIndex] }; // Clone to avoid mutation
    }
    
    async fetchMarketCap(symbol) {
        // Check cache first
        if (marketCapCache.has(symbol)) {
            return marketCapCache.get(symbol);
        }
        
        try {
            const marketCap = await this.fetchRealMarketCap(symbol);
            
            // Cache the result for 5 minutes
            marketCapCache.set(symbol, marketCap);
            setTimeout(() => {
                marketCapCache.delete(symbol);
            }, 5 * 60 * 1000);
            
            return marketCap;
        } catch (error) {
            console.error(`Error fetching market cap for ${symbol}:`, error);
            // Return a fallback value
            return this.getFallbackMarketCap(symbol);
        }
    }
    
    async fetchRealMarketCap(symbol) {
        try {
            // Use a CORS proxy to access Yahoo Finance API
            // For production, you should use your own backend or a paid proxy service
            const corsProxy = 'https://api.allorigins.win/raw?url=';
            const yahooUrl = `https://query1.finance.yahoo.com/v10/finance/quoteSummary/${symbol}?modules=defaultKeyStatistics,financialData,price`;
            const proxyUrl = corsProxy + encodeURIComponent(yahooUrl);
            
            const response = await fetch(proxyUrl);
            
            if (!response.ok) {
                throw new Error(`API request failed with status ${response.status}`);
            }
            
            const data = await response.json();
            
            if (!data.quoteSummary || !data.quoteSummary.result || data.quoteSummary.result.length === 0) {
                throw new Error('No data available from Yahoo Finance');
            }
            
            const result = data.quoteSummary.result[0];
            
            // Try to get market cap from different possible locations
            let marketCapValue = null;
            
            // Check various possible locations for market cap
            if (result.defaultKeyStatistics?.marketCap?.raw) {
                marketCapValue = result.defaultKeyStatistics.marketCap.raw;
            } else if (result.financialData?.marketCap?.raw) {
                marketCapValue = result.financialData.marketCap.raw;
            } else if (result.price?.marketCap?.raw) {
                marketCapValue = result.price.marketCap.raw;
            }
            
            if (!marketCapValue) {
                // Try to calculate market cap from price and shares outstanding
                const currentPrice = result.price?.regularMarketPrice?.raw || 
                                   result.financialData?.currentPrice?.raw;
                const sharesOutstanding = result.defaultKeyStatistics?.sharesOutstanding?.raw || 
                                        result.defaultKeyStatistics?.impliedSharesOutstanding?.raw;
                
                if (currentPrice && sharesOutstanding) {
                    marketCapValue = currentPrice * sharesOutstanding;
                } else {
                    throw new Error(`Unable to find market cap data for ${symbol}`);
                }
            }
            
            // Convert from raw value to billions
            const marketCapInBillions = marketCapValue / 1e9;
            
            console.log(`Fetched real market cap for ${symbol}: $${marketCapInBillions.toFixed(1)}B (raw: ${marketCapValue})`);
            
            return Math.round(marketCapInBillions);
            
        } catch (error) {
            console.error(`Error fetching real market cap for ${symbol}:`, error);
            throw error;
        }
    }
    
    getFallbackMarketCap(symbol) {
        // Fallback market caps if API fails (approximate values in billions)
        const fallbacks = {
            // Tech Giants
            'AAPL': 3000, 'MSFT': 2800, 'GOOGL': 1700, 'AMZN': 1500, 'NVDA': 1800,
            'META': 750, 'TSLA': 800, 'ORCL': 300, 'CRM': 180, 'ADBE': 220,
            'AMD': 230, 'INTC': 200, 'NFLX': 190, 'CSCO': 200, 'NOW': 120,
            'SNOW': 50, 'CRWD': 60, 'PLTR': 40, 'PYPL': 70, 'SHOP': 80,
            'ZM': 25, 'DOCU': 15, 'SQ': 45, 'ROKU': 5, 'ABNB': 80, 'UBER': 90, 'LYFT': 6,
            
            // Financial Services
            'BRK-B': 700, 'JPM': 400, 'BAC': 240, 'WFC': 160, 'GS': 120, 'MS': 140,
            'AXP': 110, 'V': 480, 'MA': 340, 'SCHW': 120,
            
            // Healthcare & Pharma
            'UNH': 480, 'JNJ': 420, 'PFE': 180, 'ABBV': 280, 'MRK': 280, 'BMY': 120,
            'LLY': 400, 'TMO': 200, 'DHR': 170, 'MRNA': 50,
            
            // Consumer & Retail
            'WMT': 380, 'HD': 320, 'COST': 240, 'TGT': 80, 'LOW': 140, 'KO': 260,
            'PEP': 230, 'PG': 350, 'NKE': 160, 'MCD': 200, 'SBUX': 100,
            
            // Energy & Industrial
            'XOM': 400, 'CVX': 300, 'COP': 120, 'NEE': 150, 'GE': 100, 'CAT': 140,
            'BA': 120, 'MMM': 90, 'HON': 130,
            
            // Communications & Media
            'VZ': 140, 'T': 110, 'CMCSA': 150, 'DIS': 180,
            
            // Real Estate & REITs
            'AMT': 90, 'PLD': 80, 'CCI': 60,
            
            // Transportation
            'FDX': 60, 'UPS': 120, 'UNP': 140,
            
            // Other
            'PTON': 3, 'BYND': 1
        };
        
        const fallbackValue = fallbacks[symbol];
        if (fallbackValue) {
            console.warn(`Using fallback market cap for ${symbol}: $${fallbackValue}B`);
            return fallbackValue;
        }
        
        // If no specific fallback, generate a reasonable random value based on company type
        const randomValue = Math.floor(Math.random() * 300) + 50; // $50B - $350B range
        console.warn(`Using random fallback market cap for ${symbol}: $${randomValue}B`);
        return randomValue;
    }
    
    async preloadRightCompanyMarketCap() {
        try {
            this.rightLoading.classList.remove('hidden');
            this.currentRightCompany.marketCap = await this.fetchMarketCap(this.currentRightCompany.symbol);
            this.rightLoading.classList.add('hidden');
            
            // Update the market cap display immediately after fetching
            this.rightMarketCap.querySelector('.market-cap-value').textContent = 
                this.formatMarketCap(this.currentRightCompany.marketCap);
                
            console.log(`Preloaded market cap for ${this.currentRightCompany.name}: $${this.formatMarketCap(this.currentRightCompany.marketCap)}`);
        } catch (error) {
            console.error('Error preloading right company market cap:', error);
            this.rightLoading.classList.add('hidden');
            this.currentRightCompany.marketCap = this.getFallbackMarketCap(this.currentRightCompany.symbol);
            
            // Update the market cap display with fallback value
            this.rightMarketCap.querySelector('.market-cap-value').textContent = 
                this.formatMarketCap(this.currentRightCompany.marketCap);
        }
    }
    
    updateLeftCompany() {
        this.leftCompanyName.textContent = this.currentLeftCompany.name;
        this.leftCompanyDescription.textContent = this.currentLeftCompany.description;
        this.leftCompanyIndustry.textContent = this.currentLeftCompany.industry;
        this.leftMarketCap.querySelector('.market-cap-value').textContent = 
            this.formatMarketCap(this.currentLeftCompany.marketCap);
        this.leftMarketCap.classList.remove('hidden');
    }
    
    updateRightCompany() {
        this.rightCompanyName.textContent = this.currentRightCompany.name;
        this.rightCompanyDescription.textContent = this.currentRightCompany.description;
        this.rightCompanyIndustry.textContent = this.currentRightCompany.industry;
        
        if (this.currentRightCompany.marketCap) {
            this.rightMarketCap.querySelector('.market-cap-value').textContent = 
                this.formatMarketCap(this.currentRightCompany.marketCap);
        }
        
        this.rightMarketCap.classList.add('hidden');
        this.rightLoading.classList.add('hidden');
    }
    
    formatMarketCap(marketCapInBillions) {
        if (marketCapInBillions >= 1000) {
            return `$${(marketCapInBillions / 1000).toFixed(1)}T`;
        } else {
            return `$${marketCapInBillions.toFixed(0)}B`;
        }
    }
    
    async makeGuess(guess) {
        if (this.isAnimating) return;
        
        // Ensure right company market cap is loaded
        if (!this.currentRightCompany.marketCap) {
            this.rightLoading.classList.remove('hidden');
            try {
                this.currentRightCompany.marketCap = await this.fetchMarketCap(this.currentRightCompany.symbol);
            } catch (error) {
                this.currentRightCompany.marketCap = this.getFallbackMarketCap(this.currentRightCompany.symbol);
            }
            this.rightLoading.classList.add('hidden');
            this.rightMarketCap.querySelector('.market-cap-value').textContent = 
                this.formatMarketCap(this.currentRightCompany.marketCap);
        }
        
        this.isAnimating = true;
        const isHigher = this.currentRightCompany.marketCap > this.currentLeftCompany.marketCap;
        const isCorrect = (guess === 'higher' && isHigher) || (guess === 'lower' && !isHigher);
        
        this.showResult(isCorrect);
        
        setTimeout(() => {
            if (isCorrect) {
                this.score++;
                this.updateScore();
                this.slideToNext();
            } else {
                this.endGame();
            }
        }, 1500);
    }
    
    showResult(isCorrect) {
        this.guessButtons.classList.add('hidden');
        
        // Ensure the market cap display is updated before showing
        if (this.currentRightCompany.marketCap) {
            this.rightMarketCap.querySelector('.market-cap-value').textContent = 
                this.formatMarketCap(this.currentRightCompany.marketCap);
        }
        
        this.rightMarketCap.classList.remove('hidden');
        
        this.resultIcon.textContent = isCorrect ? '✓' : '✗';
        this.resultIcon.className = `result-icon ${isCorrect ? 'correct' : 'incorrect'}`;
        this.result.classList.remove('hidden');
        
        console.log(`Showing result: ${this.currentRightCompany.name} market cap: $${this.formatMarketCap(this.currentRightCompany.marketCap)}, correct: ${isCorrect}`);
    }
    
    async slideToNext() {
        setTimeout(async () => {
            // Hide result and prepare for slide
            this.result.classList.add('hidden');
            
            // Current right becomes new left
            this.currentLeftCompany = this.currentRightCompany;
            
            // Get new right company
            this.currentRightCompany = this.getRandomCompany();
            this.usedCompanies.add(this.currentRightCompany.name);
            
            // Update left side with previous right company data
            this.updateLeftCompany();
            
            // Update right side with new company data
            this.updateRightCompany();
            
            // Preload new company's market cap
            this.preloadRightCompanyMarketCap();
            
            // Show guess buttons again
            this.showGuessButtons();
            
            this.isAnimating = false;
        }, 500);
    }
    
    showGuessButtons() {
        this.guessButtons.classList.remove('hidden');
    }
    
    updateScore() {
        this.scoreElement.textContent = this.score;
    }
    
    endGame() {
        this.finalScore.textContent = this.score;
        this.gameOver.classList.remove('hidden');
        this.isAnimating = false;
    }
    
    handleAPIError() {
        // Fallback to static data if API completely fails
        alert('Unable to fetch live market data. Please check your internet connection and try again.');
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new HigherLowerGame();
});