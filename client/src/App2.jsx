import { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import TripList from "./components/TripList";
// import { getTrips } from "./services/tripApi";
import "./App.css";

async function getTrips(keywords, signal) {
  const Search = new URLSearchParams({ keywords });
  const response = await fetch(`${"http://localhost:4001/trips"}?${Search}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error("Cannot fetch trips");
  }

  const result = await response.json();
  return result.data;
}

function App() {
  //ตัวแรก ไว้เก็บค่าที่ผู้ใช้พิมพ์ใน search bar ค้นหา
  const [searchText, setSearchText] = useState("");
  //ตัวที่สอง ไว้เก็บครายการสถานที่ท่องเที่ยว
  const [trips, setTrips] = useState([]);
  //ตัวที่สาม ไว้เก็บสถานะการโหลดข้อมูลอยู่ไหม
  const [isLoading, setIsLoading] = useState(true);
  //ตัวที่สี่ ไว้เก็บข้อความ error
  //ถ้ามีปัญหา เช่น server ไม่เปิด จะเปลี่ยนเป็นข้อความ
  //"ไม่สามารถโหลดข้อมูลได้ กรุณาตรวจสอบว่า server เปิดอยู่"
  const [error, setError] = useState("");

  //functionนี้ เมื่อ component นี้ทำงาน หรือเมื่อค่าที่กำหนดเปลี่ยน ให้ทำโค้ดในนี้
  //ทุกครั้งที่ searchText เปลี่ยน ให้ไปโหลดข้อมูลทริปใหม่จาก server
  //-----------------ตรงนี้คือหัวใจของระบบค้นหา-----------------------//
  useEffect(() => {
    const controller = new AbortController();

    async function fetchTrips() {
      try {
        setIsLoading(true);
        setError("");
        const tripResults = await getTrips(searchText, controller.signal);
        setTrips(tripResults);
      } catch (fetchError) {
        if (fetchError.name !== "AbortError") {
          setError("ไม่สามารถโหลดข้อมูลได้ กรุณาตรวจสอบว่า server เปิดอยู่");
        }
      } finally {
        if (!controller.signal.aborted)
          //หลังจากโหลดเสร็จแล้ว ถ้า request นี้ไม่ได้ถูกยกเลิก ให้ปิดสถานะ loading
          setIsLoading(false);
        //คือบอกว่า โหลดเสร็จแล้ว ไม่ต้องแสดงข้อความกำลังโหลดแล้ว;
      }
    }
    //delaySearch คือการหน่วงเวลาก่อนค้นหา
    const delaySearch = setTimeout(fetchTrips, 300);

    //ส่วนนี้จะทำงานก่อนที่ useEffect รอบใหม่จะเริ่ม หรือเมื่อ component ถูกถอดออกจากหน้าจอ
    return () => {
      //ยกเลิก timeout เก่า
      clearTimeout(delaySearch);
      //ยกเลิก request เก่า
      controller.abort();
    };
    //useEffect จะทำงานใหม่ทุกครั้งที่ searchText เปลี่ยน
  }, [searchText]);

  return (
    <main className="app">
      <header className="app__header">
        <h1 className="app__title">เที่ยวไหนดี</h1>
        <SearchBar value={searchText} onChange={setSearchText} />
      </header>
      {/* ถ้า isLoading เป็น true ให้แสดงข้อความนี้ */}
      {isLoading && (
        <p className="app__message">กำลังค้นหาสถานที่ท่องเที่ยว...</p>
      )}
      {error && <p className="app__message app__message--error">{error}</p>}
      {/* ถ้าไม่ได้กำลังโหลด และไม่มี error ให้แสดงรายการทริป */}
      {!isLoading && !error && <TripList trips={trips} />}
    </main>
  );
}

export default App;
