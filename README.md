# Higher or Lower - Market Cap Game 📈

A web-based guessing game where players compare company market capitalizations to build the longest streak possible. Similar to the classic "Higher or Lower" format but with real financial data!

![Game Preview](https://img.shields.io/badge/Game-Live%20Market%20Data-brightgreen)
![API](https://img.shields.io/badge/API-Yahoo%20Finance-blue)
![Framework](https://img.shields.io/badge/Framework-Vanilla%20JS-yellow)

## 🎮 How to Play

1. **Start with a company** - See its market cap displayed on the left
2. **New challenger appears** - A second company appears on the right (market cap hidden)
3. **Make your guess** - Click "HIGHER" or "LOWER" based on whether you think the new company has a higher or lower market cap
4. **See the result** - The market cap reveals and you see if you were correct
5. **Keep going** - If correct, the game continues with the second company becoming the new reference
6. **Build your streak** - Try to get as many correct in a row as possible!

## ✨ Features

### 🌐 Real-Time Data
- **Live market caps** fetched from Yahoo Finance API
- **Always current** - reflects real market conditions
- **Smart caching** - reduces API calls with 5-minute cache
- **Fallback system** - continues working even if API is unavailable

### 🏢 Comprehensive Database
- **80+ major companies** across all industries
- **Tech giants** (Apple, Microsoft, Google, etc.)
- **Financial services** (JPMorgan, Bank of America, etc.)
- **Healthcare** (Johnson & Johnson, Pfizer, etc.)
- **Consumer brands** (Walmart, Nike, Coca-Cola, etc.)
- **And many more!**

### 🎨 Modern Interface
- **Dark mode design** with sleek animations
- **Smooth transitions** when revealing results
- **Responsive layout** works on desktop and mobile
- **Loading indicators** for smooth user experience
- **Visual feedback** with checkmarks and error icons

### 🔧 Technical Features
- **Vanilla JavaScript** - no frameworks required
- **CORS proxy integration** for browser API access
- **Error handling** with graceful degradation
- **Performance optimized** with async data loading
- **Educational logging** in browser console

## 🚀 Getting Started

### Quick Start
1. Clone the repository:
   ```bash
   git clone https://github.com/Simeon14/Higher-or-Lower-Market-Cap-.git
   cd Higher-or-Lower-Market-Cap-
   ```

2. Open `index.html` in your web browser
3. Start playing immediately!

### Local Development
- No build process required
- No dependencies to install
- Simply open `index.html` in any modern browser
- Check browser console (F12) for debugging info

## 📁 Project Structure

```
├── index.html          # Main HTML file
├── style.css           # Styling and animations
├── script.js           # Game logic and API integration
├── companies.js        # Company database (80+ companies)
└── README.md          # This file
```

## 🔌 API Integration

The game uses Yahoo Finance API to fetch real-time market capitalization data:

- **Primary endpoint**: `query1.finance.yahoo.com/v10/finance/quoteSummary`
- **CORS proxy**: Uses `api.allorigins.win` for browser compatibility
- **Data modules**: `defaultKeyStatistics`, `financialData`, `price`
- **Fallback values**: Comprehensive static data if API fails

### Market Cap Calculation
1. Tries to fetch direct market cap from API
2. Falls back to calculating: `currentPrice × sharesOutstanding`
3. Uses cached static values as final fallback
4. All values converted to billions for display

## 🎯 Game Mechanics

- **Score tracking** - count consecutive correct guesses
- **Company variety** - never see the same company twice in a row
- **Realistic difficulty** - mix of obvious and challenging comparisons
- **Educational value** - learn real market valuations

## 🛠️ Customization

### Adding More Companies
Edit `companies.js` to add new companies:
```javascript
{
    name: "Company Name",
    symbol: "TICKER", 
    description: "What the company does",
    industry: "Industry Category"
}
```

### Styling Changes
Modify `style.css` for different themes:
- Colors defined in CSS variables
- Dark mode optimized
- Responsive breakpoints included

### API Configuration
Update `script.js` for different data sources:
- Change CORS proxy if needed
- Modify fallback values
- Adjust cache duration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Commit: `git commit -m 'Add feature'`
5. Push: `git push origin feature-name`
6. Create a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **Yahoo Finance** for providing free market data API
- **AllOrigins** for CORS proxy service
- **Higher Lower Game** for the original concept inspiration

---

**Enjoy playing and learning about market capitalizations!** 🚀📊
