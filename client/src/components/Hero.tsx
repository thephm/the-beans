'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useTranslation } from 'react-i18next'
import { Coffee, LocationOn, Favorite, Public } from '@mui/icons-material'
import { useAuth } from '@/contexts/AuthContext'

export function Hero() {
  const { t } = useTranslation()
  const { user, loading } = useAuth()
  // Wait for the sign-in check, so the intro tiles don't flash for signed-in people
  const showIntro = !loading && !user
  
  return (
    <section className="pt-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-lavender-50 via-primary-50 to-orchid-50 dark:bg-gray-950 dark:bg-none pb-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="opacity-100" // Fallback for SSR
          >
            <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-primary-700 to-orchid-600 bg-clip-text text-transparent mb-6 leading-relaxed pb-2">
              {t('hero.title')}
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
              {t('hero.subtitle')}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={`grid w-fit mx-auto grid-cols-1 sm:grid-cols-[auto_auto] gap-4 opacity-100 ${showIntro ? 'mb-12' : ''}`}
          >
            <Link
              href="/discover"
              className="bg-gradient-to-r from-primary-500 to-orchid-500 text-white h-[60px] px-8 rounded-xl font-semibold text-base shadow-lg hover:shadow-xl transform hover:scale-105 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Public sx={{ fontSize: 20 }} />
              {t('nav.discover')}
            </Link>
            <Link
              href="/suggest"
              className="bg-white text-primary-600 h-[60px] px-5 rounded-xl font-semibold text-base border border-primary-200 hover:border-primary-400 hover:bg-primary-50 dark:!border-primary-500 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Coffee sx={{ fontSize: 20 }} />
              {t('hero.suggestRoaster')}
            </Link>
          </motion.div>

          {showIntro && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="relative opacity-100"
            >
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 p-8 mx-auto max-w-4xl">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-violet-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <LocationOn sx={{ color: 'white', fontSize: 32 }} />
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{t('hero.locationBased')}</h3>
                    <p className="text-gray-600 dark:text-gray-300">{t('hero.locationDescription')}</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-violet-500 to-orchid-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Coffee sx={{ color: 'white', fontSize: 32 }} />
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{t('hero.qualityBeans')}</h3>
                    <p className="text-gray-600 dark:text-gray-300">{t('hero.qualityDescription')}</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-orchid-500 to-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Favorite sx={{ color: 'white', fontSize: 32 }} />
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{t('hero.favourites')}</h3>
                    <p className="text-gray-600 dark:text-gray-300">{t('hero.favouritesDescription')}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}
