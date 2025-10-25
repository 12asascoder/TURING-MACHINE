import React from 'react';
import Layout from '../components/Layout';
import Header from '../components/Header';
import ProblemSolver from '../components/ProblemSolver';

export default function ProblemSolverPage() {
  return (
    <Layout title="AI Problem Solver - TuringMind">
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <ProblemSolver />
      </div>
    </Layout>
  );
}
