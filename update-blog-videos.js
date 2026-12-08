import fs from 'fs';
import path from 'path';

const blogDir = './src/pages/blog';

// Function to update video elements in blog files
function updateBlogVideos() {
  const files = fs.readdirSync(blogDir).filter(file => file.endsWith('.jsx'));
  
  files.forEach(file => {
    const filePath = path.join(blogDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // Check if file already imports VideoPlayer
    if (!content.includes('import VideoPlayer')) {
      // Add VideoPlayer import after other imports
      const importMatch = content.match(/(import.*from.*['"].*components.*['"];?\n)/);
      if (importMatch) {
        content = content.replace(
          importMatch[0],
          importMatch[0] + "import VideoPlayer from '../../components/VideoPlayer';\n"
        );
        modified = true;
      }
    }

    // Replace YouTube iframe embeds with VideoPlayer
    const youtubeIframeRegex = /<iframe[^>]*src="https:\/\/www\.youtube\.com\/embed\/([^"]+)"[^>]*>[\s\S]*?<\/iframe>/g;
    content = content.replace(youtubeIframeRegex, (match, videoId) => {
      const titleMatch = match.match(/title="([^"]+)"/);
      const title = titleMatch ? titleMatch[1] : 'Video';
      modified = true;
      return `<VideoPlayer 
            src="https://youtu.be/${videoId}"
            title="${title}"
            autoplay={true}
            muted={true}
            controls={true}
            className="w-full rounded-lg"
            isYouTube={true}
          />`;
    });

    // Replace direct YouTube URLs in VideoPlayer components
    const youtubeUrlRegex = /src="https:\/\/www\.youtube\.com\/embed\/([^"]+)"/g;
    content = content.replace(youtubeUrlRegex, (match, videoId) => {
      modified = true;
      return `src="https://youtu.be/${videoId}"`;
    });

    // Replace regular video elements with VideoPlayer
    const videoRegex = /<video[^>]*>[\s\S]*?<\/video>/g;
    content = content.replace(videoRegex, (match) => {
      const srcMatch = match.match(/src="([^"]+)"/);
      const titleMatch = match.match(/title="([^"]+)"/);
      const posterMatch = match.match(/poster="([^"]+)"/);
      
      if (srcMatch) {
        const src = srcMatch[1];
        const title = titleMatch ? titleMatch[1] : 'Video';
        const poster = posterMatch ? posterMatch[1] : '/placeholder.svg';
        modified = true;
        
        return `<VideoPlayer 
            src="${src}"
            title="${title}"
            poster="${poster}"
            autoplay={true}
            muted={true}
            controls={true}
            className="w-full rounded-lg"
          />`;
      }
      return match;
    });

    // Replace video source elements within video tags
    const videoWithSourceRegex = /<video[^>]*>[\s\S]*?<source[^>]*src="([^"]+)"[^>]*\/>[\s\S]*?<\/video>/g;
    content = content.replace(videoWithSourceRegex, (match, src) => {
      const titleMatch = match.match(/title="([^"]+)"/);
      const posterMatch = match.match(/poster="([^"]+)"/);
      const title = titleMatch ? titleMatch[1] : 'Video';
      const poster = posterMatch ? posterMatch[1] : '/placeholder.svg';
      modified = true;
      
      return `<VideoPlayer 
            src="${src}"
            title="${title}"
            poster="${poster}"
            autoplay={true}
            muted={true}
            controls={true}
            className="w-full rounded-lg"
          />`;
    });

    if (modified) {
      fs.writeFileSync(filePath, content);
      console.log(`Updated ${file}`);
    }
  });
}

console.log('Starting blog video updates...');
updateBlogVideos();
console.log('Blog video updates completed!');
