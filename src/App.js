import React, { useState } from 'react';
import './App.css'; // стили пропишем ниже

function App() {
  const [originalImage, setOriginalImage] = useState(null);
  const [restoredImage, setRestoredImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState('');
  const [showComparison, setShowComparison] = useState(false);
  const [sliderValue, setSliderValue] = useState(50);

  // Обработка выбора файла
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setOriginalImage(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setRestoredImage(null);
      setShowComparison(false);
    }
  };

  // Отправка на сервер (имитация или реальный запрос)
  const handleSubmit = async () => {
    if (!originalImage) return;

    setLoading(true);
    
    // TODO: замени на свой реальный эндпоинт
    // const formData = new FormData();
    // formData.append('image', originalImage);
    // const response = await fetch('http://your-backend/colorize', {
    //   method: 'POST',
    //   body: formData
    // });
    // const data = await response.json();
    // setRestoredImage('data:image/jpeg;base64,' + data.image);

    // Имитация ответа (для демо)
    setTimeout(() => {
      // Пока просто ставим ту же картинку, чтобы был хоть какой-то результат
      // При реальной работе сюда придёт обработанное фото
      setRestoredImage(previewUrl); 
      setLoading(false);
      setShowComparison(true);
    }, 2000);
  };

  return (
    <div className="app-container">
      <h1>РЕСТАВРАЦИЯ ФОТО</h1>
      <p className="subtitle">черно-белое / выцветшее → цветное</p>

      <div className="upload-section">
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          disabled={loading}
        />
        <button onClick={handleSubmit} disabled={!originalImage || loading}>
          {loading ? 'ОБРАБОТКА...' : 'ОТПРАВИТЬ'}
        </button>
      </div>

      {previewUrl && (
        <div className="image-section">
          <div className="image-box">
            <p>ОРИГИНАЛ</p>
            <img src={previewUrl} alt="Original" className="display-image" />
          </div>

          {restoredImage && (
            <div className="image-box">
              <p>РЕСТАВРАЦИЯ</p>
              <img src={restoredImage} alt="Restored" className="display-image" />
            </div>
          )}
        </div>
      )}

      {showComparison && restoredImage && (
        <div className="comparison-section">
          <h2>СРАВНЕНИЕ ДО/ПОСЛЕ</h2>
          <div className="slider-container">
            <input
              type="range"
              min="0"
              max="100"
              value={sliderValue}
              onChange={(e) => setSliderValue(e.target.value)}
              className="slider"
            />
            <div className="comparison-wrapper">
              <img src={previewUrl} alt="Original" className="comparison-image" />
              <img
                src={restoredImage}
                alt="Restored"
                className="comparison-image"
                style={{ clipPath: `inset(0 ${100 - sliderValue}% 0 0)` }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;