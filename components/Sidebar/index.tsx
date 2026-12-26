import {
  Box,
  Button,
  Container,
  HStack,
  Heading,
  Icon,
  Link,
  Stack,
  Text,
  useBreakpointValue,
  useColorMode,
  useDisclosure,
} from '@chakra-ui/react'
import {
  fadeInUp,
  letterSpace,
  scaleUp,
  simpleOpacity,
  stagger,
} from 'config/animations'
import { SocialMedias } from 'config/sidebar'
import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'
import { FiFileText } from 'react-icons/fi'
import { RESUME_URL } from 'components/Misc/ResumeModal'
import styles from './styles.module.css'

const ResumeModal = dynamic(() => import('components/Misc/ResumeModal'))

const Sidebar = () => {
  const { colorMode } = useColorMode()
  const display = useBreakpointValue({ base: 'none', lg: 'block' })
  const surNameSize = useBreakpointValue({ base: '3xl', md: '4xl' })
  const MotionHeading = motion(Heading)
  const MotionText = motion(Text)
  const MotionStack = motion(Stack)
  const MotionButton = motion(Button)
  const MotionBox = motion(Box)
  const { isOpen, onOpen, onClose } = useDisclosure()
  // Mobile browsers render embedded PDFs poorly: open the file directly there
  const isMobile = useBreakpointValue({ base: true, md: false })

  return (
    <MotionBox
      initial="initial"
      animate="animate"
      position={{ xl: 'fixed' }}
      maxWidth={{ xl: '34%' }}
      top={{ lg: 0 }}
    >
      <motion.div
        id="sidebarCircle"
        className={`${styles.sidebar} ${
          colorMode === 'light' ? styles.dark : ''
        }`}
        variants={scaleUp}
        style={{ display: display }}
        animate={colorMode === 'dark' ? 'animate' : 'lightMode'}
      ></motion.div>
      <Container
        padding={0}
        margin={0}
        height={{ xl: '100vh' }}
        display={{ xl: 'flex' }}
        alignItems={{ xl: 'center' }}
      >
        <MotionStack variants={stagger} spacing={6} w="100">
          <MotionText
            variants={fadeInUp}
            delay={1}
            variant="accent"
            fontWeight="light"
          >
            👋 Hi, I'm
          </MotionText>
          <MotionHeading
            as="h1"
            size="2xl"
            paddingRight={{ lg: '20' }}
            textTransform="uppercase"
            variants={fadeInUp}
          >
            Souhail
          </MotionHeading>
          <MotionHeading
            as="h2"
            size={surNameSize}
            variant="emphasis"
            className={styles.marginTopForce}
            textTransform="uppercase"
            variants={letterSpace}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            HOUSNI
          </MotionHeading>

          <MotionHeading
            as="h3"
            size="md"
            variant="emphasis"
            className={styles.marginTopSmall}
            variants={fadeInUp}
          >
            Industrial Digitalization | AI & Data Science Engineering
          </MotionHeading>

          <MotionText
            variant="description"
            fontSize="small"
            paddingRight={{ lg: '12' }}
            variants={fadeInUp}
            maxWidth={{ base: '100%', lg: '80%' }}
          >
            A multidisciplinary engineer with a background in industrial engineering, specializing in AI and data science. 
            Passionate about industrial digitization and exploring emerging technologies.
            Determined to tackle challenges and shape the future of Industry 4.0.
          </MotionText>
          <HStack spacing={4}>
            <MotionButton
              size="lg"
              variant="outline"
              borderWidth="1px"
              borderRadius="0"
              fontWeight="normal"
              fontSize="sm"
              width="120px"
              variants={simpleOpacity}
              as={'a'}
              href="mailto:housnisouhail66@gmail.com"
              target="_blank"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              Get in touch!
            </MotionButton>
            <MotionButton
              size="lg"
              variant="ghost"
              borderRadius="0"
              fontWeight="normal"
              fontSize="sm"
              leftIcon={<FiFileText />}
              variants={simpleOpacity}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              {...(isMobile
                ? { as: 'a', href: RESUME_URL, target: '_blank', rel: 'noreferrer' }
                : { onClick: onOpen })}
            >
              View my CV
            </MotionButton>
          </HStack>
          <ResumeModal isOpen={isOpen} onClose={onClose} />

          <MotionBox d="flex" variants={simpleOpacity}>
            {SocialMedias.map((socMedia) => (
              <Link
                variant="description"
                key={socMedia.label}
                aria-label={socMedia.label}
                rel="noreferrer"
                width={8}
                href={socMedia.href}
                target="_blank"
                _focus={{ boxShadow: 'none' }}
              >
                <Icon w={6} h={6} as={socMedia.icon} color="currentColor" />
              </Link>
            ))}
          </MotionBox>
        </MotionStack>
      </Container>
    </MotionBox>
  )
}

export default Sidebar
