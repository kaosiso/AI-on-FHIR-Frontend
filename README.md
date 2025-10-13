# AI-on-FHIR Frontend

A React/Next.js frontend application for querying and visualizing healthcare data using natural language. This app connects to the AI-on-FHIR backend to interpret user queries and display simulated FHIR data in an intuitive, multi-language, and responsive interface.

## Live Demo

[https://ai-on-fhir-frontend-plum.vercel.app](https://ai-on-fhir-frontend-plum.vercel.app)

## Features

- **Natural Language Query Input**  
  Users can enter queries like "Show me all patients with asthma." in English, Spanish, French, and Espanyol.  
  Auto-suggestions for medical conditions such as asthma, diabetes, and hypertension.  
  Displays the corresponding generated FHIR URL dynamically.

- **Dynamic Data Visualization**  
  Query results are visualized in table and chart formats.  
  - Table shows patient name, age, and condition.  
  - Bar chart visualizes patients per condition.  
  - Pie chart shows condition distribution.

- **Filters**  
  Supports age filters (e.g., over/under a certain age) and condition filters.  
  Updates query results dynamically based on filter selections.

- **Internationalization (i18n)**  
  Multi-language support with English, Spanish, French, and Italian selectable via a dropdown toggle.

- **Responsive & Clean UI**  
  Built with TailwindCSS, shadCn styling, and React hooks for a smooth, modern user experience across devices.

## Tech Stack

- React  
- Next.js  
- TailwindCSS  
- shadCn UI components  
- Chart.js or Recharts (for charts)  
- i18next (for internationalization)

## Installation

1. Clone the repository:  
git clone https://github.com/kaosiso/AI-on-FHIR-Frontend.git
cd AI-on-FHIR-Frontend


2. Install dependencies:  
npm install

or
yarn install


3. Create a `.env.local` file to set backend API URL (if needed):  
NEXT_PUBLIC_API_URL=https://ai-on-fhir-backend-aw7f.onrender.com
GOOGLE_API_URL=https://translation.googleapis.com/language/translate/v2S
GOOGLE_API_KEY=YOUR_GOOGLE_API_KEY


4. Run the development server:  
npm run dev

or
yarn dev


Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Usage

- Type natural language queries into the input box.  
- Use the filters and language selector to refine results.  
- View patient data visually through tables and charts.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request.

## License

[MIT License](LICENSE)

## Contact

For any questions or requests, please contact the maintainer.
