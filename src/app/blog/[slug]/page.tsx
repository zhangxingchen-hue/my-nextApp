'use client'
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { useRouter } from 'next/navigation'

// 模拟博客文章数据
const posts = [
  {
    id: 1,
    title: "开始使用 Next.js 构建现代网站",
    content: `
      <p>Next.js 是一个强大的 React 框架，它使构建现代网站变得简单而高效。在本文中，我们将探讨如何开始使用 Next.js。</p>
      
      <h2>为什么选择 Next.js?</h2>
      <p>Next.js 提供了许多开箱即用的功能，使其成为构建现代 Web 应用程序的绝佳选择：</p>
      <ul>
        <li>服务器端渲染 (SSR)</li>
        <li>静态站点生成 (SSG)</li>
        <li>增量静态再生成 (ISR)</li>
        <li>文件系统路由</li>
        <li>API 路由</li>
        <li>内置 CSS 和 Sass 支持</li>
        <li>代码分割和捆绑</li>
      </ul>
      
      <h2>开始使用 Next.js</h2>
      <p>要开始使用 Next.js，您需要安装 Node.js 和 npm。然后，您可以使用以下命令创建一个新的 Next.js 项目：</p>
      <pre><code>npx create-next-app@latest my-next-app</code></pre>
      
      <p>这将创建一个新的 Next.js 项目，其中包含所有必要的配置和依赖项。</p>
      
      <h2>创建您的第一个页面</h2>
      <p>在 Next.js 中，页面是从 pages 目录中的文件自动创建的。例如，要创建一个主页，您可以创建一个名为 pages/index.js 的文件：</p>
      <pre><code>
      export default function Home() {
        return (
          &lt;div&gt;
            &lt;h1&gt;欢迎来到我的 Next.js 网站！&lt;/h1&gt;
            &lt;p&gt;这是我的第一个 Next.js 页面。&lt;/p&gt;
          &lt;/div&gt;
        )
      }
      </code></pre>
      
      <h2>结论</h2>
      <p>Next.js 是一个功能强大且灵活的框架，可以帮助您构建现代 Web 应用程序。通过其内置功能和优化，您可以创建快速、可扩展且用户友好的网站。</p>
    `,
    date: "2023-04-18",
    author: "张明",
    slug: "getting-started-with-nextjs",
  },
  {
    id: 2,
    title: "使用 Tailwind CSS 加速你的开发流程",
    content: `
      <p>Tailwind CSS 是一个实用优先的 CSS 框架，它可以帮助你快速构建现代网站，而无需离开你的 HTML。</p>
      
      <h2>Tailwind CSS 的优势</h2>
      <p>Tailwind CSS 提供了一种不同的方法来设计网站：</p>
      <ul>
        <li>无需编写自定义 CSS</li>
        <li>使用预定义的实用类</li>
        <li>高度可定制</li>
        <li>响应式设计变得简单</li>
        <li>暗模式支持</li>
      </ul>
      
      <h2>安装 Tailwind CSS</h2>
      <p>要在你的项目中安装 Tailwind CSS，你可以使用 npm：</p>
      <pre><code>npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p</code></pre>
      
      <h2>配置 Tailwind CSS</h2>
      <p>安装后，你需要配置 Tailwind 以扫描你的 HTML 文件中的类：</p>
      <pre><code>
      // tailwind.config.js
      module.exports = {
        content: [
          "./pages/**/*.{js,ts,jsx,tsx}",
          "./components/**/*.{js,ts,jsx,tsx}",
        ],
        theme: {
          extend: {},
        },
        plugins: [],
      }
      </code></pre>
      
      <h2>在你的 CSS 中添加 Tailwind 指令</h2>
      <p>在你的主 CSS 文件中，添加 Tailwind 指令：</p>
      <pre><code>
      @tailwind base;
      @tailwind components;
      @tailwind utilities;
      </code></pre>
      
      <h2>使用 Tailwind 类</h2>
      <p>现在你可以在你的 HTML 中使用 Tailwind 类：</p>
      <pre><code>
      &lt;div class="p-6 max-w-sm mx-auto bg-white rounded-xl shadow-md flex items-center space-x-4"&gt;
        &lt;div&gt;
          &lt;div class="text-xl font-medium text-black"&gt;Tailwind CSS&lt;/div&gt;
          &lt;p class="text-gray-500"&gt;使用 Tailwind CSS 加速你的开发流程&lt;/p&gt;
        &lt;/div&gt;
      &lt;/div&gt;
      </code></pre>
      
      <h2>结论</h2>
      <p>Tailwind CSS 是一个强大的工具，可以帮助你更快地构建网站。通过其实用优先的方法，你可以创建独特且响应式的设计，而无需编写自定义 CSS。</p>
    `,
    date: "2023-04-15",
    author: "李华",
    slug: "speed-up-development-with-tailwind",
  },
  {
    id: 3,
    title: "React 18 中的新特性",
    content: `
      <p>React 18 带来了许多令人兴奋的新特性和改进，包括并发渲染、自动批处理等。</p>
      
      <h2>React 18 中的主要新特性</h2>
      <p>React 18 引入了几个重要的新功能：</p>
      <ul>
        <li>并发渲染</li>
        <li>自动批处理</li>
        <li>Transitions API</li>
        <li>Suspense 改进</li>
        <li>新的客户端和服务器渲染 API</li>
      </ul>
      
      <h2>并发渲染</h2>
      <p>并发渲染是 React 18 中最重要的新功能。它允许 React 准备多个版本的 UI 同时进行，这意味着 React 可以开始渲染，暂停，然后稍后继续。这使得 React 能够在不阻塞主线程的情况下更新 UI。</p>
      
      <h2>自动批处理</h2>
      <p>在 React 18 中，所有状态更新都将自动批处理，无论它们来自哪里。这意味着如果你有多个状态更新，React 将把它们组合成一个单一的重新渲染，从而提高性能。</p>
      <pre><code>
      // 在 React 17 中，这些更新会导致两次重新渲染
      // 在 React 18 中，它们会被批处理成一次重新渲染
      function handleClick() {
        setCount(c => c + 1);
        setFlag(f => !f);
      }
      </code></pre>
      
      <h2>Transitions API</h2>
      <p>Transitions API 允许你将更新标记为"transitions"，这告诉 React 它们可以被中断，并且不需要立即显示给用户。这对于处理大型更新特别有用，这些更新可能会导致 UI 暂时冻结。</p>
      <pre><code>
      import { startTransition } from 'react';
      
      // 紧急更新
      setInputValue(input);
      
      // 标记为 transition 的更新
      startTransition(() => {
        setSearchQuery(input);
      });
      </code></pre>
      
      <h2>升级到 React 18</h2>
      <p>要升级到 React 18，你需要更新你的依赖项并更改你的应用程序的入口点：</p>
      <pre><code>
      // 安装 React 18
      npm install react@18 react-dom@18
      
      // 更新你的入口点
      import { createRoot } from 'react-dom/client';
      
      const container = document.getElementById('root');
      const root = createRoot(container);
      root.render(&lt;App /&gt;);
      </code></pre>
      
      <h2>结论</h2>
      <p>React 18 带来了许多令人兴奋的新功能，这些功能可以帮助你构建更好的用户体验。通过并发渲染、自动批处理和 Transitions API，你可以创建更流畅、更响应的应用程序。</p>
    `,
    date: "2023-04-10",
    author: "王芳",
    slug: "new-features-in-react-18",
  },
]

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = posts.find((post) => post.slug === params.slug)
  const router = useRouter();
  console.log('params >>>',  params)

  if (!post) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-3xl font-bold mb-4">文章未找到</h1>
        <p className="mb-6">抱歉，我们找不到您请求的文章。</p>
        {/* <Link href="/"> */}
          <Button onClick={() => router.push('/')}>返回首页</Button>
        {/* </Link> */}
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" />
        返回首页
      </Link>

      <article className="max-w-3xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
          <div className="text-muted-foreground">
            {post.date} · {post.author}
          </div>
        </header>

        <div className="prose prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: post.content }} />
      </article>
    </div>
  )
}