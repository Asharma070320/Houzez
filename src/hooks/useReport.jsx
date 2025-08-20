import React from 'react'
import { ReportCtx } from '../contexts/ReportContext'

const useReport = () => {
    const ctx = ReportCtx();
    console.log(ctx);
  return (
    <div>useReport</div>
  )
}

export default useReport