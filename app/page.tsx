import LineChart02 from '../src/components/line-chart-02';

export default function Home() {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-6">
        ระบบแสดงกราฟข้อมูลภาพยนตร์
      </h1>

      <LineChart02 />
    </main>
  );
}