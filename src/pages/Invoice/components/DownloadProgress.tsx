
interface DownloadProgressProps {
  progress: number;
  message: string;
}

export default function DownloadProgress({ progress, message }: DownloadProgressProps) {
  return (
    <div className="progress-container">
      <style>
        {`
          .progress-container {
            margin: 30px auto;
            max-width: 500px;
            text-align: center;
          }
          
          .progress-message {
            margin-bottom: 15px;
            font-size: 16px;
            color: #333;
          }
          
          .progress-bar-container {
            height: 20px;
            background-color: #e9ecef;
            border-radius: 10px;
            overflow: hidden;
            margin-bottom: 10px;
          }
          
          .progress-bar-fill {
            height: 100%;
            background-color: #0066cc;
            transition: width 0.3s ease;
          }
          
          .progress-percentage {
            font-size: 14px;
            color: #666;
            font-weight: bold;
          }
        `}
      </style>
      <div className="progress-message">{message}</div>
      <div className="progress-bar-container">
        <div 
          className="progress-bar-fill" 
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <div className="progress-percentage">{progress}%</div>
    </div>
  );
}