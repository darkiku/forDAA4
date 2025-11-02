import React, { useState, useMemo } from 'react';
import { BarChart, Bar, LineChart, Line, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Upload, TrendingUp, Clock, Activity } from 'lucide-react';

const GraphAnalysis = () => {
  const defaultData = [
    {Dataset: "small_1", Nodes: 6, Edges: 16, SCCs: 1, SCC_Time_ns: 53100, Topo_Time_ns: 2700, Shortest_Time_ns: 7000, Longest_Time_ns: 1300, DFS_Visits: 6, Edges_Traversed: 16, Push_Ops: 2, Pop_Ops: 2, Relaxations: 0, Critical_Path_Length: 0},
    {Dataset: "small_2", Nodes: 8, Edges: 12, SCCs: 8, SCC_Time_ns: 18400, Topo_Time_ns: 12400, Shortest_Time_ns: 8700, Longest_Time_ns: 2500, DFS_Visits: 8, Edges_Traversed: 12, Push_Ops: 16, Pop_Ops: 16, Relaxations: 12, Critical_Path_Length: 12},
    {Dataset: "small_3", Nodes: 10, Edges: 17, SCCs: 4, SCC_Time_ns: 18100, Topo_Time_ns: 3700, Shortest_Time_ns: 1600, Longest_Time_ns: 1700, DFS_Visits: 10, Edges_Traversed: 17, Push_Ops: 8, Pop_Ops: 8, Relaxations: 3, Critical_Path_Length: 7},
    {Dataset: "medium_1", Nodes: 12, Edges: 35, SCCs: 3, SCC_Time_ns: 21200, Topo_Time_ns: 3100, Shortest_Time_ns: 1400, Longest_Time_ns: 4900, DFS_Visits: 12, Edges_Traversed: 35, Push_Ops: 6, Pop_Ops: 6, Relaxations: 3, Critical_Path_Length: 6},
    {Dataset: "medium_2", Nodes: 15, Edges: 48, SCCs: 1, SCC_Time_ns: 38400, Topo_Time_ns: 1800, Shortest_Time_ns: 800, Longest_Time_ns: 800, DFS_Visits: 15, Edges_Traversed: 48, Push_Ops: 2, Pop_Ops: 2, Relaxations: 0, Critical_Path_Length: 0},
    {Dataset: "medium_3", Nodes: 18, Edges: 44, SCCs: 18, SCC_Time_ns: 33100, Topo_Time_ns: 16800, Shortest_Time_ns: 6100, Longest_Time_ns: 5900, DFS_Visits: 18, Edges_Traversed: 44, Push_Ops: 36, Pop_Ops: 36, Relaxations: 60, Critical_Path_Length: 47},
    {Dataset: "large_1", Nodes: 25, Edges: 73, SCCs: 5, SCC_Time_ns: 39600, Topo_Time_ns: 3200, Shortest_Time_ns: 1100, Longest_Time_ns: 1400, DFS_Visits: 25, Edges_Traversed: 73, Push_Ops: 10, Pop_Ops: 10, Relaxations: 0, Critical_Path_Length: 0},
    {Dataset: "large_2", Nodes: 35, Edges: 184, SCCs: 1, SCC_Time_ns: 98300, Topo_Time_ns: 1900, Shortest_Time_ns: 1000, Longest_Time_ns: 500, DFS_Visits: 35, Edges_Traversed: 184, Push_Ops: 2, Pop_Ops: 2, Relaxations: 0, Critical_Path_Length: 0},
    {Dataset: "large_3", Nodes: 45, Edges: 181, SCCs: 45, SCC_Time_ns: 126700, Topo_Time_ns: 74500, Shortest_Time_ns: 38500, Longest_Time_ns: 29400, DFS_Visits: 45, Edges_Traversed: 181, Push_Ops: 90, Pop_Ops: 90, Relaxations: 396, Critical_Path_Length: 128}
  ];

  const [data, setData] = useState(defaultData);
  const [activeView, setActiveView] = useState('performance');

  const categories = useMemo(() => {
    return data.map(d => ({
      ...d,
      Category: d.Nodes <= 10 ? 'Small' : d.Nodes <= 20 ? 'Medium' : 'Large',
      TotalTime: d.SCC_Time_ns + d.Topo_Time_ns + d.Shortest_Time_ns + d.Longest_Time_ns,
      Density: (d.Edges / (d.Nodes * (d.Nodes - 1))).toFixed(3)
    }));
  }, [data]);

  const summaryStats = useMemo(() => {
    const byCategory = {
      Small: categories.filter(d => d.Category === 'Small'),
      Medium: categories.filter(d => d.Category === 'Medium'),
      Large: categories.filter(d => d.Category === 'Large')
    };

    return Object.entries(byCategory).map(([cat, items]) => ({
      Category: cat,
      AvgNodes: (items.reduce((s, i) => s + i.Nodes, 0) / items.length).toFixed(1),
      AvgEdges: (items.reduce((s, i) => s + i.Edges, 0) / items.length).toFixed(1),
      AvgSCCTime: (items.reduce((s, i) => s + i.SCC_Time_ns, 0) / items.length).toFixed(0),
      AvgTopoTime: (items.reduce((s, i) => s + i.Topo_Time_ns, 0) / items.length).toFixed(0),
      AvgTotalTime: (items.reduce((s, i) => s + i.TotalTime, 0) / items.length).toFixed(0)
    }));
  }, [categories]);

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
                <Activity className="text-blue-600" />
                Graph Algorithms Performance Analysis
              </h1>
              <p className="text-slate-600 mt-2">SCC, Topological Sort & DAG Shortest Paths</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex gap-3 mb-6">
          {['performance', 'operations', 'complexity', 'summary'].map(view => (
            <button
              key={view}
              onClick={() => setActiveView(view)}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                activeView === view
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {view.charAt(0).toUpperCase() + view.slice(1)}
            </button>
          ))}
        </div>

        {/* Performance View */}
        {activeView === 'performance' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                <Clock className="text-blue-600" size={24} />
                Execution Time by Algorithm (nanoseconds)
              </h2>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={categories}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="Dataset" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="SCC_Time_ns" fill="#3b82f6" name="SCC Time" />
                  <Bar dataKey="Topo_Time_ns" fill="#8b5cf6" name="Topo Time" />
                  <Bar dataKey="Shortest_Time_ns" fill="#10b981" name="Shortest Path" />
                  <Bar dataKey="Longest_Time_ns" fill="#f59e0b" name="Longest Path" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-bold text-slate-800 mb-4">Time vs Graph Size</h2>
              <ResponsiveContainer width="100%" height={400}>
                <ScatterChart>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="Nodes" name="Nodes" />
                  <YAxis name="Time (ns)" />
                  <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                  <Legend />
                  <Scatter name="SCC Time" data={categories} fill="#3b82f6" dataKey="SCC_Time_ns" />
                  <Scatter name="Topo Time" data={categories} fill="#8b5cf6" dataKey="Topo_Time_ns" />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Operations View */}
        {activeView === 'operations' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-bold text-slate-800 mb-4">DFS Operations</h2>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={categories}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="Dataset" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="DFS_Visits" stroke="#3b82f6" strokeWidth={2} name="DFS Visits" />
                  <Line type="monotone" dataKey="Edges_Traversed" stroke="#10b981" strokeWidth={2} name="Edges Traversed" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-bold text-slate-800 mb-4">Stack Operations (Kahn's Algorithm)</h2>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={categories}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="Dataset" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="Push_Ops" fill="#8b5cf6" name="Push Operations" />
                  <Bar dataKey="Pop_Ops" fill="#ec4899" name="Pop Operations" />
                  <Bar dataKey="Relaxations" fill="#f59e0b" name="Edge Relaxations" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Complexity View */}
        {activeView === 'complexity' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-bold text-slate-800 mb-4">Graph Structure Analysis</h2>
              <ResponsiveContainer width="100%" height={400}>
                <ScatterChart>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="Edges" name="Edges" />
                  <YAxis dataKey="TotalTime" name="Total Time (ns)" />
                  <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                  <Legend />
                  <Scatter name="Small" data={categories.filter(d => d.Category === 'Small')} fill="#3b82f6" />
                  <Scatter name="Medium" data={categories.filter(d => d.Category === 'Medium')} fill="#10b981" />
                  <Scatter name="Large" data={categories.filter(d => d.Category === 'Large')} fill="#f59e0b" />
                </ScatterChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-bold text-slate-800 mb-4">SCCs Distribution</h2>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={categories}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="Dataset" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="SCCs" fill="#8b5cf6" name="Number of SCCs" />
                  <Bar dataKey="Critical_Path_Length" fill="#f59e0b" name="Critical Path Length" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Summary View */}
        {activeView === 'summary' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {summaryStats.map(stat => (
                <div key={stat.Category} className="bg-white rounded-lg shadow-lg p-6">
                  <h3 className="text-lg font-bold text-slate-800 mb-4">{stat.Category} Graphs</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Avg Nodes:</span>
                      <span className="font-semibold">{stat.AvgNodes}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Avg Edges:</span>
                      <span className="font-semibold">{stat.AvgEdges}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Avg SCC Time:</span>
                      <span className="font-semibold">{stat.AvgSCCTime} ns</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Avg Topo Time:</span>
                      <span className="font-semibold">{stat.AvgTopoTime} ns</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-slate-600 font-medium">Avg Total:</span>
                      <span className="font-bold text-blue-600">{stat.AvgTotalTime} ns</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-bold text-slate-800 mb-4">Detailed Results Table</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-slate-100">
                    <tr>
                      <th className="px-4 py-2 text-left">Dataset</th>
                      <th className="px-4 py-2 text-right">Nodes</th>
                      <th className="px-4 py-2 text-right">Edges</th>
                      <th className="px-4 py-2 text-right">SCCs</th>
                      <th className="px-4 py-2 text-right">SCC Time (ns)</th>
                      <th className="px-4 py-2 text-right">Topo Time (ns)</th>
                      <th className="px-4 py-2 text-right">Critical Path</th>
                    </tr>
                  </thead>
                  <tbody>
                    {categories.map((row, i) => (
                      <tr key={i} className="border-b hover:bg-slate-50">
                        <td className="px-4 py-2 font-medium">{row.Dataset}</td>
                        <td className="px-4 py-2 text-right">{row.Nodes}</td>
                        <td className="px-4 py-2 text-right">{row.Edges}</td>
                        <td className="px-4 py-2 text-right">{row.SCCs}</td>
                        <td className="px-4 py-2 text-right">{row.SCC_Time_ns.toLocaleString()}</td>
                        <td className="px-4 py-2 text-right">{row.Topo_Time_ns.toLocaleString()}</td>
                        <td className="px-4 py-2 text-right">{row.Critical_Path_Length}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Key Findings */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg shadow-lg p-6 text-white mt-6">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <TrendingUp size={28} />
            Key Findings
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur">
              <h3 className="font-bold mb-2">⚡ Performance Scaling</h3>
              <p className="text-sm">SCC time scales roughly O(V+E). Large_3 with 45 nodes and 181 edges shows ~127μs execution time.</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur">
              <h3 className="font-bold mb-2">🔄 SCC Detection</h3>
              <p className="text-sm">DAG structures (8 SCCs in small_2, 45 SCCs in large_3) show more Pop/Push operations in topological sort.</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur">
              <h3 className="font-bold mb-2">📊 Graph Density Impact</h3>
              <p className="text-sm">Dense graphs (large_2: 184 edges) vs sparse (small_2: 12 edges) show linear scaling in edge traversal.</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur">
              <h3 className="font-bold mb-2">🎯 Critical Path</h3>
              <p className="text-sm">Longest critical path is 128 in large_3 with 45 SCCs, indicating a highly acyclic structure.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GraphAnalysis;