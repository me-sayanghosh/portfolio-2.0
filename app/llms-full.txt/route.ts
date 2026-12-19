import { blogsData } from '../../src/features/blogs/data/blogsData';
import { BASE_URL } from '../../src/lib/jsonLd';
import { textResponse } from '../../src/lib/textResponse';

export const dynamic = 'force-static';

export function GET() {
  const posts = blogsData.map((blog) => {
    const body = blog.sections.map((s) =>
      [s.heading && `## ${s.heading}`, s.body, s.bullets?.map((b) => `- ${b}`).join('\n'), s.callout, s.codeSnippet?.code].filter(Boolean).join('\n\n')
    );
    return [`# ${blog.title}`, `${BASE_URL}/blogs/${blog.id} (${blog.date})`, blog.excerpt, ...body].join('\n\n');
  });
  return textResponse(posts.join('\n\n---\n\n') + '\n');
}
