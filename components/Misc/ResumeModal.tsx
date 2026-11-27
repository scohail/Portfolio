import {
  Box,
  Button,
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

export const RESUME_URL = '/Souhail_Housni_CV.pdf'
export const RESUME_FILENAME = 'Souhail_Housni_CV.pdf'

type IResumeModal = {
  isOpen: boolean
  onClose(): void
}

const ResumeModal = ({ isOpen, onClose }: IResumeModal) => {
  const frameBg = useColorModeValue('gray.100', 'gray.900')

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
            src={`${RESUME_URL}#view=FitH&toolbar=0`}
            title="Souhail Housni — CV"
            width="100%"
            height="72vh"
            border="none"
            borderRadius="md"
            backgroundColor={frameBg}
          />
        </ModalBody>
        <ModalFooter>
          <HStack spacing={3}>
            <Button
              as="a"
              href={RESUME_URL}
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
              href={RESUME_URL}
              download={RESUME_FILENAME}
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
