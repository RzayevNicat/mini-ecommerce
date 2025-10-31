import { Alert } from 'antd';
import React from 'react'
import './alerts.css'
type AlertsProps = {
  error: any;
  typeMessage: "error" | "success" | "info" | "warning"; // istədiyin tip variantları
};
export const Alerts: React.FC<AlertsProps> = ({ error, typeMessage }) => {
      const onClose = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
        
      };
      
  return (
    <div className='alert'>
        {
        error && <Alert
          message="Error"
          description={error?.response.data.error}
          type={typeMessage==="error"? 'error':'success'}
          closable
          onClose={onClose}
        
          
        />
      }
    </div>
  )
}
