import React from 'react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Premium Toolz
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Underground Marketing Berlin
        </p>
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            🎉 Anwendung läuft!
          </h2>
          <p className="text-gray-600 mb-6">
            Die Anwendung wurde erfolgreich auf Netlify deployed.
          </p>
          <div className="space-y-2 text-sm text-gray-500">
            <p>✅ React funktioniert</p>
            <p>✅ TypeScript funktioniert</p>
            <p>✅ Tailwind CSS funktioniert</p>
            <p>✅ Deployment erfolgreich</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
