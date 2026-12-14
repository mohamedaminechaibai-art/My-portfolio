import React from 'react';
import Layout from './Layout.jsx';
import Hero from './components/Hero.jsx';
import ProjectsGrid from './components/ProjectsGrid.jsx';
import TechStackGrid from './components/TechStackGrid.jsx';
import ContactSchematic from './components/ContactSchematic.jsx';

export default function App() {
  return (
    <Layout>
      <Hero />
      <ProjectsGrid />
      <TechStackGrid />
      <ContactSchematic />
    </Layout>
  );
}