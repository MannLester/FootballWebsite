export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Football Analytics Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-300">Get insights into team performance, player statistics, and match predictions</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="text-3xl mr-3">⚽</div>
              <div>
                <p className="text-sm text-gray-500">Total Matches</p>
                <p className="text-2xl font-semibold text-gray-900">1,247</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="text-3xl mr-3">👥</div>
              <div>
                <p className="text-sm text-gray-500">Teams Analyzed</p>
                <p className="text-2xl font-semibold text-gray-900">42</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="text-3xl mr-3">🎯</div>
              <div>
                <p className="text-sm text-gray-500">Prediction Accuracy</p>
                <p className="text-2xl font-semibold text-gray-900">87.3%</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="text-3xl mr-3">📊</div>
              <div>
                <p className="text-sm text-gray-500">Data Points</p>
                <p className="text-2xl font-semibold text-gray-900">500K+</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Predictions */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Match Predictions</h2>
              </div>
              <div className="p-6">
                <div className="text-center text-gray-500 dark:text-gray-400 py-8">
                  <div className="text-4xl mb-4">📈</div>
                  <p>Interactive charts and prediction results will be displayed here</p>
                  <p className="text-sm mt-2">Data visualization components coming soon...</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Quick Actions</h2>
              </div>
              <div className="p-6 space-y-4">
                <a href="/prediction" className="block w-full bg-green-50 hover:bg-green-100 border border-green-200 rounded-lg p-4 text-center transition-colors">
                  <div className="text-2xl mb-2">⚽</div>
                  <div className="font-medium text-green-800">Predict Match Result</div>
                  <div className="text-sm text-green-600">Compare two teams</div>
                </a>
                
                <a href="/best-xi" className="block w-full bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg p-4 text-center transition-colors">
                  <div className="text-2xl mb-2">🏆</div>
                  <div className="font-medium text-blue-800">View Best XI</div>
                  <div className="text-sm text-blue-600">Top performing players</div>
                </a>
                
                <a href="/dataset" className="block w-full bg-purple-50 hover:bg-purple-100 border border-purple-200 rounded-lg p-4 text-center transition-colors">
                  <div className="text-2xl mb-2">📊</div>
                  <div className="font-medium text-purple-800">Explore Dataset</div>
                  <div className="text-sm text-purple-600">Data insights & process</div>
                </a>
              </div>
            </div>

            {/* Performance Summary */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Performance Summary</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-300">Model Accuracy</span>
                    <span className="text-sm font-semibold text-green-600 dark:text-green-400">87.3%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '87.3%' }}></div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-300">Data Coverage</span>
                    <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">94.1%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '94.1%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
