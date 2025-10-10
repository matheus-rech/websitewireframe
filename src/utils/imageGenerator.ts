interface ImageGenerationAPI {
  endpoint: string;
  apiKey: string;
  model?: string;
}

interface ImageRequest {
  prompt: string;
  baseImage?: string;
  guidanceScale?: number;
  seed?: number;
}

interface WavespeedResponse {
  id: string;
  status: string;
  result?: {
    image_url: string;
  };
}

export class ImageGenerator {
  private api: ImageGenerationAPI;
  private baseUrl = 'https://api.wavespeed.ai/api/v3';

  constructor(api: ImageGenerationAPI) {
    this.api = api;
  }

  async generateImage(request: ImageRequest): Promise<string> {
    try {
      // Step 1: Submit the generation request
      const response = await fetch(`${this.baseUrl}/bytedance/seededit-v3`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.api.apiKey}`,
        },
        body: JSON.stringify({
          enable_base64_output: false,
          guidance_scale: request.guidanceScale || 0.5,
          image: request.baseImage || "https://d1q70pf5vjeyhc.cloudfront.net/media/92d2d4ca66f84793adcb20742b15d262/images/1754625994407030583_8lSE2kzS.png",
          prompt: request.prompt,
          seed: request.seed || -1
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: WavespeedResponse = await response.json();
      const requestId = data.id;

      // Step 2: Poll for the result
      return await this.pollForResult(requestId);
    } catch (error) {
      console.error('Image generation failed:', error);
      throw error;
    }
  }

  private async pollForResult(requestId: string): Promise<string> {
    const maxAttempts = 30; // 5 minutes with 10 second intervals
    let attempts = 0;

    while (attempts < maxAttempts) {
      try {
        const response = await fetch(`${this.baseUrl}/predictions/${requestId}/result`, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${this.api.apiKey}`,
          }
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data: WavespeedResponse = await response.json();

        if (data.status === 'completed' && data.result?.image_url) {
          return data.result.image_url;
        } else if (data.status === 'failed') {
          throw new Error('Image generation failed');
        }

        // Wait 10 seconds before next poll
        await new Promise(resolve => setTimeout(resolve, 10000));
        attempts++;
      } catch (error) {
        console.error(`Polling attempt ${attempts + 1} failed:`, error);
        attempts++;
        await new Promise(resolve => setTimeout(resolve, 5000));
      }
    }

    throw new Error('Image generation timed out');
  }

  async downloadAndSaveImage(imageUrl: string, fileName: string, folder: string = 'generated'): Promise<string> {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      
      // Create a download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      
      // Trigger download
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Clean up
      window.URL.revokeObjectURL(url);
      
      // Return local path for use in the app
      return `/src/assets/images/${folder}/${fileName}`;
    } catch (error) {
      console.error('Image download failed:', error);
      throw error;
    }
  }

  // Generate placeholder image as base64
  generatePlaceholder(width: number, height: number, text: string): string {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d')!;
    
    // Background
    ctx.fillStyle = '#f1f5f9';
    ctx.fillRect(0, 0, width, height);
    
    // Text
    ctx.fillStyle = '#64748b';
    ctx.font = `${Math.min(width, height) / 10}px Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, width / 2, height / 2);
    
    return canvas.toDataURL();
  }
}