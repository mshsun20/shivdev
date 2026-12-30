import React from 'react';
import { Activity, ArrowUpRight, BookOpen, Clock3, Eye, FolderKanban, MessageSquareText, Plus } from 'lucide-react';
import { Link } from 'react-router';
import PageHeader from '../../components/PageHeader';
import { dashboardStats, activityFeed, trafficData } from '../../data/dashboard';
import { projects } from '../../data/projects';
import PageAnimation from '../../components/PageAnimation';

const icons = { FolderKanban, Eye, MessageSquareText, BookOpen };

const Dashboard = () => {
  const maxTraffic = Math.max(...trafficData.map((item) => item.value));
  return (
    <PageAnimation className="space-y-6">
      <PageHeader eyebrow="YOUR SPACE AT A GLANCE" title="Good morning, Admin." description="Here's what's happening across your portfolio today." action={<Link className="btn btn-primary" to="/projects"><Plus size={16} /> New project</Link>} />
      <section className="welcome-card">
        <div>
          <span className="welcome-kicker">CREATIVE CONTROL, MADE SIMPLE</span>
          <h2>Your work deserves<br />a great showcase.</h2>
          <p>Manage your projects, sharpen your story and keep your portfolio fresh.</p>
          <Link to="/content">
            Explore content studio <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="welcome-art">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-core">S<span>.</span></div>
          <div className="art-chip chip-top">✳ Design</div>
          <div className="art-chip chip-bottom">↗ Build</div>
        </div>
      </section>
      <div className="section-title">
        <div>
          <span className="eyebrow">PERFORMANCE</span>
          <h2>Workspace overview</h2>
        </div>
        <span className="muted-label">Demo metrics · Last 30 days</span>
      </div>
      <div className="stats-grid">
        {dashboardStats.map((stat) => {
          const Icon = icons[stat.icon];
          return <article className="stat-card" key={stat.label}>
            <div className="stat-top">
              <span>{stat.label}</span>
              <span className="stat-icon"><Icon size={17} /></span>
            </div>
            <strong>{stat.value}</strong>
            <small className="stat-trend">↗ {stat.change}</small>
          </article>;
        })}
      </div>
      <div className="dashboard-bottom">
        <section className="panel">
          <div className="panel-heading"><div><span className="eyebrow">RECENT UPDATES</span><h2>Activity</h2></div><Activity size={18} /></div>{activityFeed.map((entry) => <div className="activity-row" key={entry.title + entry.detail}><span className="activity-dot" /><div><b>{entry.title}</b><p>{entry.detail}</p></div><small>{entry.time}</small></div>)}
        </section>
        <section className="panel traffic-panel">
          <div className="panel-heading"><div><span className="eyebrow">AUDIENCE</span><h2>Weekly traffic</h2></div><Eye size={18} /></div>
          <div className="traffic-bars">
            {trafficData.map((item) => <div className="traffic-column" key={item.day}>
              <div className="traffic-track">
                <span style={{ height: `${(item.value / maxTraffic) * 100}%` }} />
              </div>
              <small>{item.day}</small>
            </div>)}
          </div>
          <div className="traffic-caption"><b>2,480</b><span>visits this month</span></div>
        </section>
      </div>
      <section className="panel recent-projects">
        <div className="panel-heading">
          <div>
            <span className="eyebrow">PORTFOLIO</span><h2>Recent projects</h2>
          </div>
          <Link to="/projects">
            View all <ArrowUpRight size={14} />
          </Link>
        </div>
        <div className="mini-project-list">
          {projects.slice(0, 3).map((project) => <div className="mini-project-row" key={project.id}>
            <span className="project-mark">{project.name.slice(0, 1)}</span>
            <div>
              <b>{project.name}</b>
              <small>{project.category} · {project.client}</small>
            </div>
            <span className={`status-badge status-${project.status.toLowerCase().replaceAll(' ', '-')}`}>{project.status}</span>
          </div>)}
        </div>
      </section>
    </PageAnimation>
  );
}

export default React.memo(Dashboard);
