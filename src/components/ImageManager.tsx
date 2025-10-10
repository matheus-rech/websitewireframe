import React, { useState, useEffect } from 'react';
import { ImageGenerator } from '../utils/imageGenerator';
import { requiredImages, ImageRequirement } from '../utils/imageRequirements';
import { Button } from './ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { Badge } from './ui/Badge';

interface ImageManagerProps {
  apiConfig: {
    endpoint: string;
    apiKey: string;
    model?: string;
  };
  onImagesGenerated?: (images: Record<string, string>) => void;
}

export function ImageManager({ apiConfig, onImagesGenerated }: ImageManagerProps) {
  const [generator, setGenerator] = useState<ImageGenerator | null>(null);
  const [generatedImages, setGeneratedImages] = useState<Record<string, string>>({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentlyGenerating, setCurrentlyGenerating] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    if (apiConfig.endpoint && apiConfig.apiKey) {
      setGenerator(new ImageGenerator(apiConfig));
    }
  }, [apiConfig]);

  const addLog = (message: string) => {
    setLogs(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`]);
  };

  const generateAllImages = async () => {
    if (!generator) return;

    setIsGenerating(true);
    setProgress(0);
    setLogs([]);
    addLog('Starting image generation process...');

    const highPriorityImages = requiredImages.filter(img => img.priority === 'high');
    const totalImages = highPriorityImages.length;
    const newImages: Record<string, string> = {};

    for (let i = 0; i < totalImages; i++) {
      const imageReq = highPriorityImages[i];
      setCurrentlyGenerating(imageReq.name);
      addLog(`Generating: ${imageReq.name}`);
      
      try {
        const imageUrl = await generator.generateImage({
          prompt: imageReq.prompt,
          guidanceScale: 0.7,
          seed: -1
        });

        addLog(`✓ Generated ${imageReq.name}`);

        // Download and save locally
        const localPath = await generator.downloadAndSaveImage(
          imageUrl, 
          imageReq.name, 
          imageReq.folder
        );
        
        newImages[imageReq.id] = localPath;
        setGeneratedImages(prev => ({ ...prev, [imageReq.id]: imageUrl }));
        setProgress(((i + 1) / totalImages) * 100);
        
        addLog(`✓ Saved ${imageReq.name} to ${imageReq.folder}/ folder`);
        
        // Small delay to prevent rate limiting
        await new Promise(resolve => setTimeout(resolve, 2000));
      } catch (error) {
        addLog(`✗ Failed to generate ${imageReq.name}: ${error}`);
        console.error(`Failed to generate ${imageReq.name}:`, error);
        
        // Generate placeholder instead
        const placeholder = generator.generatePlaceholder(800, 600, imageReq.name);
        newImages[imageReq.id] = placeholder;
        setGeneratedImages(prev => ({ ...prev, [imageReq.id]: placeholder }));
      }
    }

    setIsGenerating(false);
    setCurrentlyGenerating(null);
    addLog(`✓ Completed! Generated ${Object.keys(newImages).length} images.`);
    onImagesGenerated?.(newImages);
  };

  const generateSingleImage = async (imageReq: ImageRequirement) => {
    if (!generator) return;

    setCurrentlyGenerating(imageReq.name);
    addLog(`Generating single image: ${imageReq.name}`);
    
    try {
      const imageUrl = await generator.generateImage({
        prompt: imageReq.prompt,
        guidanceScale: 0.7,
        seed: -1
      });

      const localPath = await generator.downloadAndSaveImage(
        imageUrl, 
        imageReq.name, 
        imageReq.folder
      );
      
      setGeneratedImages(prev => ({ ...prev, [imageReq.id]: imageUrl }));
      addLog(`✓ Generated and saved ${imageReq.name}`);
    } catch (error) {
      addLog(`✗ Failed to generate ${imageReq.name}: ${error}`);
      const placeholder = generator?.generatePlaceholder(800, 600, imageReq.name);
      if (placeholder) {
        setGeneratedImages(prev => ({ ...prev, [imageReq.id]: placeholder }));
      }
    } finally {
      setCurrentlyGenerating(null);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Healthcare Image Generator</h2>
        <p className="text-gray-600 mb-6">
          Generate professional medical images for PANCHATATVA HEALTHCARE website
        </p>
        
        <div className="flex gap-4 mb-6">
          <Button 
            onClick={generateAllImages} 
            disabled={!generator || isGenerating}
            className="bg-primary text-white"
            size="lg"
          >
            {isGenerating ? 'Generating Images...' : 'Generate All High Priority Images'}
          </Button>
          
          {isGenerating && (
            <div className="flex items-center gap-3">
              <div className="w-48 bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-primary h-3 rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <span className="text-sm font-medium text-gray-700">{Math.round(progress)}%</span>
            </div>
          )}
        </div>

        {currentlyGenerating && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-3"></div>
              <p className="text-blue-800 font-medium">Currently generating: {currentlyGenerating}</p>
            </div>
          </div>
        )}
      </div>

      {/* Generation Logs */}
      {logs.length > 0 && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Generation Logs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-900 text-green-400 p-4 rounded-lg max-h-48 overflow-y-auto font-mono text-sm">
              {logs.map((log, index) => (
                <div key={index} className="mb-1">{log}</div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Image Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {requiredImages.map((imageReq) => (
          <Card key={imageReq.id} className="overflow-hidden">
            <div className="aspect-video bg-gray-100 relative overflow-hidden">
              {generatedImages[imageReq.id] ? (
                <img 
                  src={generatedImages[imageReq.id]} 
                  alt={imageReq.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gradient-to-br from-gray-50 to-gray-100">
                  <div className="text-center">
                    <svg className="w-12 h-12 mx-auto mb-2 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                    </svg>
                    <p className="text-sm">Not generated yet</p>
                  </div>
                </div>
              )}
            </div>
            
            <CardContent className="p-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-sm truncate">{imageReq.name}</h3>
                  <Badge 
                    variant={imageReq.priority === 'high' ? 'error' : 
                            imageReq.priority === 'medium' ? 'warning' : 'outline'}
                  >
                    {imageReq.priority}
                  </Badge>
                </div>
                
                <p className="text-xs text-gray-600 line-clamp-2">{imageReq.prompt}</p>
                
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span>{imageReq.size}</span>
                  <span>•</span>
                  <span>{imageReq.category}</span>
                </div>
                
                <div className="flex flex-wrap gap-1">
                  {imageReq.usage.slice(0, 2).map((usage, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs">
                      {usage}
                    </Badge>
                  ))}
                  {imageReq.usage.length > 2 && (
                    <Badge variant="outline" className="text-xs">
                      +{imageReq.usage.length - 2}
                    </Badge>
                  )}
                </div>
                
                <Button 
                  size="sm" 
                  variant="outline" 
                  onClick={() => generateSingleImage(imageReq)}
                  disabled={currentlyGenerating === imageReq.name}
                  className="w-full"
                >
                  {currentlyGenerating === imageReq.name ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-3 w-3 border-b border-gray-600 mr-2"></div>
                      Generating...
                    </div>
                  ) : 'Generate Image'}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}