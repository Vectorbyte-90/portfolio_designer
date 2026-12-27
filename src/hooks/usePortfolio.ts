import { useEffect, useState } from 'react'
import { portfolioStore } from '../services/portfolioStore'
import { PortfolioData } from '../types/portfolio'

export function usePortfolio(): PortfolioData {
  const [data, setData] = useState<PortfolioData>(() => portfolioStore.getData())

  useEffect(() => {
    return portfolioStore.subscribe(setData)
  }, [])

  return data
}
