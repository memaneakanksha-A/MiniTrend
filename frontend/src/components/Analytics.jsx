import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const Analytics = ({ data }) => {
    return (
        <div style={{ padding: '20px' }}>
            <h3>Most Viewed Products</h3>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="views" fill="#8884d8" />
                </BarChart>
            </ResponsiveContainer>

            <h3>Daily Activity Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="likes" stroke="#82ca9d" />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};