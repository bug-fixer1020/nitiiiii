import React, { useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line
} from 'recharts';

const COLORS = ['#f43f5e', '#ec4899', '#d946ef', '#a855f7', '#6366f1', '#3b82f6', '#0ea5e9'];

const DashboardCharts = ({ bookings = [] }) => {
  // 1. Bookings per Service (Bar Chart)
  const serviceData = useMemo(() => {
    const counts = {};
    bookings.forEach(b => {
      // Handle both object structure (if API returns joins) or simple IDs
      // Assuming API returns 'service_name' as seen in bookings.php
      const name = b.service_name || `Service ${b.service_id}`;
      counts[name] = (counts[name] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10); // Top 10 services
  }, [bookings]);

  // 2. Revenue per Day (Line Chart)
  // Need price information. If bookings doesn't have it, we might need to fetch it or assume it's in the join
  // Looking at bookings.php, it joins services table so we should have access to price if we select it
  // But the current API SELECT query in bookings.php is: SELECT b.*, s.name as service_name ...
  // It does NOT select price. We will need to update the backend or work with what we have.
  // For now, let's assume we can get price or just count bookings per day.
  // Let's count bookings per day for now to be safe.
  const bookingsPerDay = useMemo(() => {
    const counts = {};
    bookings.forEach(b => {
      const date = b.booking_date; // YYYY-MM-DD
      counts[date] = (counts[date] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([date, count]) => ({ date, count }))
      .sort((a, b) => new Date(a.date) - new Date(b.date));
  }, [bookings]);

  // 3. Status Distribution (Pie Chart)
  const statusData = useMemo(() => {
    const counts = {};
    bookings.forEach(b => {
      const status = b.status.charAt(0).toUpperCase() + b.status.slice(1);
      counts[status] = (counts[status] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [bookings]);

  return (
    <div className="space-y-8 mb-12">
      <h2 className="text-2xl font-semibold text-gray-800">Analytics Overview</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Service Popularity */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-medium text-gray-700 mb-4">Most Popular Services</h3>
          <div className="h-80 w-full" style={{ minHeight: '320px' }}>
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <BarChart data={serviceData} layout="vertical" margin={{ left: 40 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={120} tick={{fontSize: 12}} />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" name="Bookings" fill="#f43f5e" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Booking Status */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-medium text-gray-700 mb-4">Booking Status Distribution</h3>
          <div className="h-80 w-full" style={{ minHeight: '320px' }}>
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bookings Trend */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 lg:col-span-2">
          <h3 className="text-lg font-medium text-gray-700 mb-4">Booking Trends (Last 30 Days)</h3>
          <div className="h-80 w-full" style={{ minHeight: '320px' }}>
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <LineChart data={bookingsPerDay}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="date" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="count" name="Daily Bookings" stroke="#f43f5e" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardCharts;
