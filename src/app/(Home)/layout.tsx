import Navbar from "@/components/Navbar";
import "../globals.css";
import Footer from "@/components/Footer";
import { Toaster } from "react-hot-toast";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <title>RupyaPehachano – Smart Indian Currency Identifier</title>
        <meta
          name="description"
          content="RupyaPehachano is an advanced Indian currency identification system powered by YOLOv8 deep learning technology. It detects and recognizes Indian banknotes across all major denominations with high accuracy.
          Optimized for real-time currency detection, this project is ideal for developers building AI tools for mobile apps, fintech systems, accessibility platforms, ATMs, and kiosk automation.
          
          Using a custom-trained YOLOv8 model, RupyaPehachano handles cluttered scenes, low-light conditions, rotations, and multiple-note images with ease.This project serves as the perfect reference for anyone looking to work on AI currency detectors, ML-based Indian note recognition, object detection, or computer vision applications."
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Roboto+Condensed:ital,wght@0,100..900;1,100..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`roboto-condensed antialiased`}>
        <Toaster />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
