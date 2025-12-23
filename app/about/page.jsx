export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8">About Maggi</h1>
        
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Research Overview</h2>
          <p className="text-gray-700 mb-6">
            This comprehensive guide about maggi is based on extensive research 
            conducted using advanced autonomous research methodologies. Our analysis covers 
            multiple aspects including current trends, best practices, and future opportunities.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="font-semibold mb-2">Research Areas</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Core Concepts & Fundamentals</li>
                <li>• Current Trends & Developments</li>
                <li>• Best Practices & Standards</li>
                <li>• Real-World Examples</li>
                <li>• Market Landscape</li>
                <li>• Future Opportunities</li>
              </ul>
            </div>
            
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="font-semibold mb-2">Methodology</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Autonomous research agent</li>
                <li>• Web-based data collection</li>
                <li>• Multi-source analysis</li>
                <li>• Strategic insights</li>
                <li>• UI/UX considerations</li>
                <li>• Market gap analysis</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}