import React, { useState } from 'react';
import { ImageManager } from '../components/ImageManager';
import { Button } from '../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

export function ImageSetup() {
  const [apiConfig, setApiConfig] = useState({
    endpoint: 'https://api.wavespeed.ai/api/v3',
    apiKey: 'd06bf3f0fa75ed23b252553cd8df06bb878621012107b61bd79d4e368a7d8e27',
    model: 'seededit-v3'
  });
  const [showManager, setShowManager] = useState(false);

  const handleConfigSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (apiConfig.endpoint && apiConfig.apiKey) {
      setShowManager(true);
    }
  };

  if (showManager) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <ImageManager 
          apiConfig={apiConfig}
          onImagesGenerated={(images) => {
            console.log('Generated images:', images);
            alert(`Successfully generated ${Object.keys(images).length} images! Check your downloads folder and move them to the appropriate folders in src/assets/images/`);
          }}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            PANCHATATVA HEALTHCARE
          </h1>
          <p className="text-xl text-gray-600">Professional Image Generation System</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>AI Image Generator Setup</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleConfigSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    API Endpoint
                  </label>
                  <input
                    type="url"
                    value={apiConfig.endpoint}
                    onChange={(e) => setApiConfig(prev => ({ ...prev, endpoint: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                    readOnly
                  />
                  <p className="text-xs text-gray-500 mt-1">Wavespeed AI API endpoint</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    API Key
                  </label>
                  <input
                    type="password"
                    value={apiConfig.apiKey}
                    onChange={(e) => setApiConfig(prev => ({ ...prev, apiKey: e.target.value }))}
                    placeholder="Wavespeed API key..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">Your Wavespeed AI API key (pre-filled)</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Model
                  </label>
                  <select
                    value={apiConfig.model}
                    onChange={(e) => setApiConfig(prev => ({ ...prev, model: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="seededit-v3">SeededIT v3 (Bytedance)</option>
                  </select>
                </div>

                <Button type="submit" className="w-full bg-primary text-white" size="lg">
                  Start Image Generation
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>What Will Be Generated</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Badge variant="error">High Priority</Badge>
                  <span className="text-sm">8 images</span>
                </div>
                <ul className="text-sm text-gray-600 space-y-1 ml-4">
                  <li>• Hero brain care illustration</li>
                  <li>• Doctor consultation photo</li>
                  <li>• Modern surgery room</li>
                  <li>• Spine MRI scan</li>
                  <li>• Stroke treatment illustration</li>
                  <li>• Professional doctor portrait</li>
                  <li>• Patient care scene</li>
                  <li>• Emergency care visual</li>
                </ul>
              </div>

              <div className="border-t pt-4">
                <div className="flex items-center gap-3 mb-2">
                  <Badge variant="warning">Medium Priority</Badge>
                  <span className="text-sm">2 images</span>
                </div>
                <ul className="text-sm text-gray-600 space-y-1 ml-4">
                  <li>• Modern clinic reception</li>
                  <li>• Telemedicine consultation</li>
                </ul>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">Generation Info</h4>
                <p className="text-blue-800 text-sm">
                  Wavespeed AI SeededIT v3: Image transformation model<br/>
                  Using provided API key for 8 high-priority images
                </p>
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">How It Works</h4>
                <p className="text-green-800 text-sm">
                  1. SeededIT v3 transforms a base image using your prompt<br/>
                  2. Generated images will download automatically<br/>
                  3. Move images to: <code className="bg-white px-1 rounded text-xs">src/assets/images/[category]/</code>
                </p>
              </div>

              <div className="bg-yellow-50 p-4 rounded-lg">
                <h4 className="font-semibold text-yellow-900 mb-2">Important Notes</h4>
                <ul className="text-yellow-800 text-sm space-y-1">
                  <li>• Generated images are medical/healthcare focused</li>
                  <li>• Professional quality suitable for healthcare website</li>
                  <li>• Images follow Indian healthcare context</li>
                  <li>• Placeholders will be used if generation fails</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 text-center">
          <Card className="max-w-2xl mx-auto">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-3">How It Works</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                <div className="text-center">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-blue-600 font-semibold">1</span>
                  </div>
                  <p>Enter API Key</p>
                </div>
                <div className="text-center">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-blue-600 font-semibold">2</span>
                  </div>
                  <p>Generate Images</p>
                </div>
                <div className="text-center">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-blue-600 font-semibold">3</span>
                  </div>
                  <p>Auto Download</p>
                </div>
                <div className="text-center">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-blue-600 font-semibold">4</span>
                  </div>
                  <p>Move to Folders</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}