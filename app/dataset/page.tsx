export default function Dataset() {
  const datasetStats = {
    totalRecords: 50847,
    teams: 42,
    seasons: 8,
    features: 127,
    matchesAnalyzed: 3420,
    playersTracked: 1850
  };

  const dataProcessingSteps = [
    {
      step: 1,
      title: "Data Collection",
      description: "Gathering raw football data from multiple sources",
      details: [
        "Match results and statistics from official league APIs",
        "Player performance data from tracking systems",
        "Team formation and tactical information",
        "Weather and venue conditions",
        "Historical head-to-head records"
      ],
      icon: "📊",
      color: "blue"
    },
    {
      step: 2,
      title: "Data Cleaning",
      description: "Preprocessing and standardizing the collected data",
      details: [
        "Handling missing values and outliers",
        "Standardizing team and player names",
        "Converting different date formats",
        "Removing duplicate entries",
        "Validating data integrity"
      ],
      icon: "🧹",
      color: "green"
    },
    {
      step: 3,
      title: "Feature Engineering",
      description: "Creating meaningful features for machine learning",
      details: [
        "Calculating team form over last 5 matches",
        "Creating player fitness and availability indicators",
        "Encoding categorical variables",
        "Generating rolling statistics",
        "Building composite performance metrics"
      ],
      icon: "⚙️",
      color: "purple"
    },
    {
      step: 4,
      title: "Model Training",
      description: "Training AI models on the processed data",
      details: [
        "Splitting data into train/validation/test sets",
        "Implementing ensemble methods",
        "Cross-validation for model selection",
        "Hyperparameter tuning",
        "Performance evaluation and metrics"
      ],
      icon: "🤖",
      color: "red"
    }
  ];

  const sampleData = [
    { match: "Arsenal vs Chelsea", date: "2024-01-15", homeGoals: 2, awayGoals: 1, homeXG: 1.8, awayXG: 0.9 },
    { match: "Liverpool vs Man City", date: "2024-01-18", homeGoals: 1, awayGoals: 3, homeXG: 1.2, awayXG: 2.4 },
    { match: "Tottenham vs Newcastle", date: "2024-01-21", homeGoals: 0, awayGoals: 2, homeXG: 0.7, awayXG: 1.6 },
    { match: "Man United vs Brighton", date: "2024-01-24", homeGoals: 3, awayGoals: 1, homeXG: 2.1, awayXG: 1.3 },
    { match: "West Ham vs Aston Villa", date: "2024-01-27", homeGoals: 1, awayGoals: 1, homeXG: 1.4, awayXG: 1.5 }
  ];

  const getColorClasses = (color: string): string => {
    const colors: Record<string, string> = {
      blue: "bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-900 dark:border-blue-700 dark:text-blue-200",
      green: "bg-green-50 border-green-200 text-green-800 dark:bg-green-900 dark:border-green-700 dark:text-green-200",
      purple: "bg-purple-50 border-purple-200 text-purple-800 dark:bg-purple-900 dark:border-purple-700 dark:text-purple-200",
      red: "bg-red-50 border-red-200 text-red-800 dark:bg-red-900 dark:border-red-700 dark:text-red-200"
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Dataset & Data Processing</h1>
          <p className="text-gray-600 dark:text-gray-300">Explore the comprehensive football dataset and our data processing methodology</p>
        </div>

        {/* Dataset Overview */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Dataset Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-blue-50 rounded-lg border border-blue-200">
              <div className="text-3xl font-bold text-blue-600 mb-2">{datasetStats.totalRecords.toLocaleString()}</div>
              <div className="text-sm text-blue-800 font-medium">Total Records</div>
            </div>
            <div className="text-center p-6 bg-green-50 rounded-lg border border-green-200">
              <div className="text-3xl font-bold text-green-600 mb-2">{datasetStats.teams}</div>
              <div className="text-sm text-green-800 font-medium">Teams Covered</div>
            </div>
            <div className="text-center p-6 bg-purple-50 rounded-lg border border-purple-200">
              <div className="text-3xl font-bold text-purple-600 mb-2">{datasetStats.seasons}</div>
              <div className="text-sm text-purple-800 font-medium">Seasons</div>
            </div>
            <div className="text-center p-6 bg-red-50 rounded-lg border border-red-200">
              <div className="text-3xl font-bold text-red-600 mb-2">{datasetStats.features}</div>
              <div className="text-sm text-red-800 font-medium">Features</div>
            </div>
            <div className="text-center p-6 bg-yellow-50 rounded-lg border border-yellow-200">
              <div className="text-3xl font-bold text-yellow-600 mb-2">{datasetStats.matchesAnalyzed.toLocaleString()}</div>
              <div className="text-sm text-yellow-800 font-medium">Matches Analyzed</div>
            </div>
            <div className="text-center p-6 bg-indigo-50 rounded-lg border border-indigo-200">
              <div className="text-3xl font-bold text-indigo-600 mb-2">{datasetStats.playersTracked.toLocaleString()}</div>
              <div className="text-sm text-indigo-800 font-medium">Players Tracked</div>
            </div>
          </div>
        </div>

        {/* Data Processing Pipeline */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Data Processing Pipeline</h2>
          <div className="space-y-8">
            {dataProcessingSteps.map((step) => (
              <div key={step.step} className="flex items-start space-x-6">
                <div className={`flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center text-2xl ${getColorClasses(step.color)}`}>
                  {step.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${getColorClasses(step.color)}`}>
                      Step {step.step}
                    </span>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{step.title}</h3>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">{step.description}</p>
                  <ul className="space-y-2">
                    {step.details.map((detail, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                        <span className="text-green-500 mr-2">✓</span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sample Data */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Sample Match Data</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Match</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Score</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Home xG</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Away xG</th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {sampleData.map((match, index) => (
                  <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                      {match.match}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                      {match.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {match.homeGoals} - {match.awayGoals}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {match.homeXG}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {match.awayXG}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-4">
            This is a sample of our match dataset. The complete dataset includes detailed player statistics, 
            tactical formations, weather conditions, and many more features.
          </p>
        </div>

        {/* Key Features */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Features List */}
          <div className="bg-white rounded-lg shadow p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Key Data Features</h2>
            <div className="space-y-4">
              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="font-semibold text-gray-900">Team Statistics</h3>
                <p className="text-sm text-gray-600">Goals, possession, shots, passes, defensive actions</p>
              </div>
              <div className="border-l-4 border-green-500 pl-4">
                <h3 className="font-semibold text-gray-900">Player Performance</h3>
                <p className="text-sm text-gray-600">Individual ratings, minutes played, fitness levels</p>
              </div>
              <div className="border-l-4 border-purple-500 pl-4">
                <h3 className="font-semibold text-gray-900">Match Context</h3>
                <p className="text-sm text-gray-600">Venue, weather, referee, competition importance</p>
              </div>
              <div className="border-l-4 border-red-500 pl-4">
                <h3 className="font-semibold text-gray-900">Historical Data</h3>
                <p className="text-sm text-gray-600">Head-to-head records, seasonal trends, form analysis</p>
              </div>
            </div>
          </div>

          {/* Data Quality Metrics */}
          <div className="bg-white rounded-lg shadow p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Data Quality Metrics</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Data Completeness</span>
                <span className="text-sm font-semibold text-green-600">98.7%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '98.7%' }}></div>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Data Accuracy</span>
                <span className="text-sm font-semibold text-blue-600">96.2%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '96.2%' }}></div>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Processing Speed</span>
                <span className="text-sm font-semibold text-purple-600">1.2M records/min</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-500 h-2 rounded-full" style={{ width: '85%' }}></div>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Update Frequency</span>
                <span className="text-sm font-semibold text-orange-600">Real-time</span>
              </div>
            </div>
          </div>
        </div>

        {/* Technologies Used */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Technologies & Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl mb-2">🐍</div>
              <div className="font-medium text-gray-900">Python</div>
              <div className="text-sm text-gray-600">Data processing & ML</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-2xl mb-2">🔥</div>
              <div className="font-medium text-gray-900">PyTorch</div>
              <div className="text-sm text-gray-600">Deep learning models</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl mb-2">📊</div>
              <div className="font-medium text-gray-900">Pandas</div>
              <div className="text-sm text-gray-600">Data manipulation</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl mb-2">🗄️</div>
              <div className="font-medium text-gray-900">PostgreSQL</div>
              <div className="text-sm text-gray-600">Data storage</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}