import Image from "next/image";

export default function Home() {

  const images = ["01.png", "02.png", "03.png", "04.png", "05.png", "06.png", "07.png", "08.png", "09.png", "10.png", "11.png", "12.png", "13.png", "14.png", "15.png", "16.png", "17.png", "18.png", "19.png", "20.png", "21.png", "22.png", "23.png", "24.png", "25.png", "26.png", "27.png", "28.png", "29.png", "30.png"]
  return (
    <div className="bg-gray-200 flex flex-col items-center justify-center ">
      <div className=" h-[8vh]"></div>
      {images.map((image, index) => (
        <div key={index} className="w-[90vw] ">
          <Image width={1920} height={1080} src={`/${image}`} alt="Pravin" />
        </div>
      ))}
      <div className=" h-[10vh]"></div>
    </div>
  );
}
