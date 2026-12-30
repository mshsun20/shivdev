import React from 'react';
import { ArrowUpRight, BookOpen, FolderKanban, PlusCircle } from 'lucide-react';
import { Link } from 'react-router';
import PageHeader from '../../components/PageHeader';

const contentAreas = [
  { title: 'Knowledge base', description: 'Publish helpful articles, guides and documentation.', count: '27 articles', to: '/content/knowledge-base', icon: BookOpen },
  { title: 'Portfolio projects', description: 'Curate the projects displayed on your public portfolio.', count: '12 projects', to: '/projects', icon: FolderKanban }
];

const ContentManagement = () => {
  return (
    <>
      <PageHeader eyebrow="CONTENT STUDIO" title="Content management" description="Keep your portfolio content clear, current and useful." />
      <div className="content-area-grid">
        {contentAreas.map(({ title, description, count, to, icon: Icon }) => (
          <Link className="content-area-card" to={to} key={title}>
            <span className="content-area-icon"><Icon size={21} /></span>
            <span className="content-area-count">{count}</span>
            <h2>{title}</h2><p>{description}</p><span className="content-area-link">Open workspace <ArrowUpRight size={15} /></span>
          </Link>
        ))}
      </div>
      <div className="content-tip"><PlusCircle size={18} /><div><b>One place for your story</b><p>Use the knowledge base for detailed information and projects for your public work showcase.</p></div></div>
    </>
  );
}

export default React.memo(ContentManagement);
