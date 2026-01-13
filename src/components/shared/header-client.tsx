'use client';

import { useState, useEffect } from 'react';
import { Header } from './header';

export function HeaderClient() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return isClient ? <Header /> : null;
}
