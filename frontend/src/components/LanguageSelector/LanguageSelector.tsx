import { Box, Button, Menu, MenuButton, MenuItem, MenuList } from '@chakra-ui/react'
import { useTranslation } from 'react-i18next'
import { FiChevronDown } from 'react-icons/fi'

import { Language } from '~shared/types'

import { LanguageTranslation } from '~/assets/icons'

const LANGUAGE_LABELS = {
  [Language.ENGLISH]: 'English',
  [Language.CHINESE]: '中文',
  [Language.MALAY]: 'Bahasa Melayu',
  [Language.TAMIL]: 'தமிழ்',
  [Language.THAI]: 'ภาษาไทย',
}

export const LanguageSelector = (): JSX.Element => {
  const { i18n } = useTranslation()

  const handleLanguageChange = (language: Language) => {
    i18n.changeLanguage(language)
    // Store the language preference in localStorage
    localStorage.setItem('formsg-language', language)
  }

  return (
    <Box>
      <Menu>
        <MenuButton
          as={Button}
          rightIcon={<FiChevronDown />}
          leftIcon={<LanguageTranslation />}
          variant="outline"
          size="sm"
        >
          {LANGUAGE_LABELS[i18n.language as Language] || LANGUAGE_LABELS[Language.ENGLISH]}
        </MenuButton>
        <MenuList>
          <MenuItem onClick={() => handleLanguageChange(Language.ENGLISH)}>
            {LANGUAGE_LABELS[Language.ENGLISH]}
          </MenuItem>
          <MenuItem onClick={() => handleLanguageChange(Language.CHINESE)}>
            {LANGUAGE_LABELS[Language.CHINESE]}
          </MenuItem>
          <MenuItem onClick={() => handleLanguageChange(Language.MALAY)}>
            {LANGUAGE_LABELS[Language.MALAY]}
          </MenuItem>
          <MenuItem onClick={() => handleLanguageChange(Language.TAMIL)}>
            {LANGUAGE_LABELS[Language.TAMIL]}
          </MenuItem>
          <MenuItem onClick={() => handleLanguageChange(Language.THAI)}>
            {LANGUAGE_LABELS[Language.THAI]}
          </MenuItem>
        </MenuList>
      </Menu>
    </Box>
  )
}

