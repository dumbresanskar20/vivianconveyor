// Simple markdown to HTML parser for blog content
export const parseMarkdown = (markdown) => {
  let html = markdown;

  // Convert headers
  html = html.replace(/^### (.*$)/gim, '<h3 class="text-2xl font-bold text-white mt-8 mb-4">$1</h3>');
  html = html.replace(/^## (.*$)/gim, '<h2 class="text-3xl font-bold text-white mt-10 mb-6">$1</h2>');
  html = html.replace(/^# (.*$)/gim, '<h1 class="text-4xl font-bold text-white mt-12 mb-8">$1</h1>');

  // Convert bold text
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-white">$1</strong>');

  // Convert italic text
  html = html.replace(/\*(.*?)\*/g, '<em class="italic text-gray-300">$1</em>');

  // Convert links
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-red-400 hover:text-red-300 underline transition-colors" target="_blank" rel="noopener noreferrer">$1</a>');

  // Convert unordered lists
  html = html.replace(/^\* (.*$)/gim, '<li class="text-gray-300 mb-2">• $1</li>');
  html = html.replace(/(<li.*<\/li>)/s, '<ul class="list-none space-y-2 mb-6 ml-4">$1</ul>');

  // Convert paragraphs
  html = html.replace(/^(?!<[hul]|<\/[hul]|<li|^\s*$)(.*$)/gim, '<p class="text-gray-300 mb-4 leading-relaxed">$1</p>');

  // Convert horizontal rules
  html = html.replace(/^---$/gim, '<hr class="border-gray-700 my-8">');

  // Convert numbered lists
  html = html.replace(/^(\d+)\. (.*$)/gim, '<li class="text-gray-300 mb-2">$1. $2</li>');

  // Clean up multiple consecutive line breaks
  html = html.replace(/\n\n+/g, '\n');

  return html;
};

// Extract metadata from markdown content
export const extractBlogMetadata = (markdown, filename) => {
  const lines = markdown.split('\n');
  const title = lines.find(line => line.startsWith('# '))?.replace('# ', '').trim() || 
                filename.replace(/^blog_\d+_/, '').replace(/\.md$/, '').replace(/_/g, ' ');
  
  // Estimate read time (average 200 words per minute)
  const wordCount = markdown.split(/\s+/).length;
  const readTime = Math.ceil(wordCount / 200);

  // Extract category from filename or content
  let category = 'Conveyors';
  if (filename.includes('Mobile')) category = 'Mobile Conveyors';
  else if (filename.includes('Truck')) category = 'Truck Loaders';
  else if (filename.includes('Telescopic')) category = 'Telescopic Conveyors';
  else if (filename.includes('Bag_Stacker')) category = 'Bag Stackers';
  else if (filename.includes('Multiutility')) category = 'Multi-Utility';

  // Generate tags from filename and content
  const tags = [];
  if (filename.includes('Mobile')) tags.push('mobile-conveyors');
  if (filename.includes('Truck')) tags.push('truck-loaders');
  if (filename.includes('Telescopic')) tags.push('telescopic-conveyors');
  if (filename.includes('Bag')) tags.push('bag-handling');
  if (filename.includes('Pune')) tags.push('pune');
  if (filename.includes('Manufacturer')) tags.push('manufacturers');
  tags.push('material-handling', 'industrial-automation');

  return {
    title,
    readTime,
    category,
    tags: [...new Set(tags)], // Remove duplicates
    publishDate: new Date().toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  };
};
