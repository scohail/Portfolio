import { useState } from 'react'
import {
  Box,
  Button,
  ButtonGroup,
  HStack,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  useColorModeValue,
} from '@chakra-ui/react'
import { FiDownload, FiExternalLink } from 'react-icons/fi'

export const RESUMES = {
  fr: { url: '/Souhail_Housni_CV.pdf', filename: 'Souhail_Housni_CV.pdf' },
  en: { url: '/Souhail_Housni_CV_EN.pdf', filename: 'Souhail_Housni_CV_EN.pdf' },
} as const

type ResumeLang = keyof typeof RESUMES

export const RESUME_URL = RESUMES.fr.url
export const RESUME_FILENAME = RESUMES.fr.filename

type IResumeModal = {
  isOpen: boolean
  onClose(): void
}

const ResumeModal = ({ isOpen, onClose }: IResumeModal) => {
  const frameBg = useColorModeValue('gray.100', 'gray.900')
  const [lang, setLang] = useState<ResumeLang>('fr')
  const resume = RESUMES[lang]

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="4xl"
      motionPreset="slideInBottom"
      isCentered
    >
      <ModalOverlay />
      <ModalContent marginX={4}>
        <ModalHeader>Curriculum Vitae</ModalHeader>
        <ModalCloseButton />
        <ModalBody paddingX={4}>
          <Box
            as="iframe"
            key={lang}
            src={`${resume.url}#view=FitH&toolbar=0`}
            title={`Souhail Housni — CV (${lang.toUpperCase()})`}
            width="100%"
            height="72vh"
            border="none"
            borderRadius="md"
            backgroundColor={frameBg}
          />
        </ModalBody>
        <ModalFooter justifyContent="space-between" flexWrap="wrap" gap={3}>
          <ButtonGroup size="sm" isAttached variant="outline" role="group" aria-label="CV language">
            {(Object.keys(RESUMES) as ResumeLang[]).map((l) => (
              <Button
                key={l}
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                borderRadius="0"
                fontWeight={lang === l ? 'bold' : 'normal'}
                colorScheme={lang === l ? 'teal' : 'gray'}
                variant={lang === l ? 'solid' : 'outline'}
              >
                {l.toUpperCase()}
              </Button>
            ))}
          </ButtonGroup>
          <HStack spacing={3}>
            <Button
              as="a"
              href={resume.url}
              target="_blank"
              rel="noreferrer"
              variant="ghost"
              fontWeight="normal"
              leftIcon={<FiExternalLink />}
            >
              Open in new tab
            </Button>
            <Button
              as="a"
              href={resume.url}
              download={resume.filename}
              variant="outline"
              borderRadius="0"
              fontWeight="normal"
              leftIcon={<FiDownload />}
            >
              Download
            </Button>
          </HStack>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}

export default ResumeModal
