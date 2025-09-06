import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import { Camera, FlipHorizontal, Upload, CircleCheck as CheckCircle, TriangleAlert as AlertTriangle, Info } from 'lucide-react-native';
import { DiseaseResultCard } from '@/components/DiseaseResultCard';
import { AIService } from '@/services/AIService';
import { LanguageService } from '@/services/LanguageService';

export default function DiseaseScreen() {
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [diseaseResult, setDiseaseResult] = useState(null);
  const cameraRef = useRef<CameraView>(null);

  const handleCameraPermission = async () => {
    if (!permission) {
      return <View />;
    }

    if (!permission.granted) {
      const result = await requestPermission();
      if (!result.granted) {
        Alert.alert(
          LanguageService.getText('permissionRequired', currentLanguage),
          LanguageService.getText('cameraPermissionMessage', currentLanguage)
        );
        return;
      }
    }
    
    setShowCamera(true);
  };

  const takePicture = async () => {
    if (cameraRef.current) {
      try {
        const photo = await cameraRef.current.takePictureAsync();
        setCapturedImage(photo.uri);
        setShowCamera(false);
        await analyzeDiseaseFromImage(photo.uri);
      } catch (error) {
        Alert.alert('Error', 'Failed to take picture. Please try again.');
      }
    }
  };

  const analyzeDiseaseFromImage = async (imageUri: string) => {
    setIsAnalyzing(true);
    try {
      // Simulate AI analysis
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const result = await AIService.analyzePlantDisease(imageUri);
      setDiseaseResult(result);
      
      Alert.alert(
        LanguageService.getText('analysisComplete', currentLanguage),
        LanguageService.getText('diseaseDetectionComplete', currentLanguage)
      );
    } catch (error) {
      Alert.alert('Error', 'Disease analysis failed. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const toggleCameraFacing = () => {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  };

  const resetAnalysis = () => {
    setCapturedImage(null);
    setDiseaseResult(null);
    setShowCamera(false);
  };

  if (showCamera && permission?.granted) {
    return (
      <SafeAreaView style={styles.container}>
        <CameraView 
          ref={cameraRef}
          style={styles.camera} 
          facing={facing}
        >
          <View style={styles.cameraControls}>
            <TouchableOpacity style={styles.controlButton} onPress={toggleCameraFacing}>
              <FlipHorizontal size={24} color="white" />
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.captureButton} onPress={takePicture}>
              <View style={styles.captureButtonInner} />
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.controlButton} 
              onPress={() => setShowCamera(false)}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </CameraView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>
            {LanguageService.getText('diseaseDetection', currentLanguage)}
          </Text>
          <Text style={styles.subtitle}>
            {LanguageService.getText('scanCropForDiseases', currentLanguage)}
          </Text>
        </View>

        {/* Instructions */}
        <View style={styles.instructionsCard}>
          <Info size={20} color="#3B82F6" />
          <View style={styles.instructionsText}>
            <Text style={styles.instructionsTitle}>
              {LanguageService.getText('howToScan', currentLanguage)}
            </Text>
            <Text style={styles.instructionsDesc}>
              {LanguageService.getText('scanInstructions', currentLanguage)}
            </Text>
          </View>
        </View>

        {/* Captured Image */}
        {capturedImage && (
          <View style={styles.imageContainer}>
            <Image source={{ uri: capturedImage }} style={styles.capturedImage} />
            {isAnalyzing && (
              <View style={styles.analyzingOverlay}>
                <Text style={styles.analyzingText}>
                  {LanguageService.getText('analyzingImage', currentLanguage)}
                </Text>
              </View>
            )}
          </View>
        )}

        {/* Disease Result */}
        {diseaseResult && !isAnalyzing && (
          <DiseaseResultCard 
            result={diseaseResult} 
            language={currentLanguage}
          />
        )}

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          {!capturedImage ? (
            <TouchableOpacity
              style={styles.cameraButton}
              onPress={handleCameraPermission}
            >
              <Camera size={24} color="white" />
              <Text style={styles.buttonText}>
                {LanguageService.getText('takePicture', currentLanguage)}
              </Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.retakeButton}
              onPress={resetAnalysis}
            >
              <Camera size={24} color="white" />
              <Text style={styles.buttonText}>
                {LanguageService.getText('retakePicture', currentLanguage)}
              </Text>
            </TouchableOpacity>
          )}
          
          <TouchableOpacity style={styles.uploadButton}>
            <Upload size={24} color="#22C55E" />
            <Text style={styles.uploadButtonText}>
              {LanguageService.getText('uploadFromGallery', currentLanguage)}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Tips */}
        <View style={styles.tipsSection}>
          <Text style={styles.tipsTitle}>
            {LanguageService.getText('photographyTips', currentLanguage)}
          </Text>
          <View style={styles.tip}>
            <CheckCircle size={16} color="#22C55E" />
            <Text style={styles.tipText}>
              {LanguageService.getText('tip1', currentLanguage)}
            </Text>
          </View>
          <View style={styles.tip}>
            <CheckCircle size={16} color="#22C55E" />
            <Text style={styles.tipText}>
              {LanguageService.getText('tip2', currentLanguage)}
            </Text>
          </View>
          <View style={styles.tip}>
            <CheckCircle size={16} color="#22C55E" />
            <Text style={styles.tipText}>
              {LanguageService.getText('tip3', currentLanguage)}
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  camera: {
    flex: 1,
  },
  cameraControls: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'transparent',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    paddingBottom: 50,
  },
  controlButton: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  captureButton: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderWidth: 4,
    borderColor: 'white',
  },
  captureButtonInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'white',
  },
  cancelText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    paddingTop: 15,
    paddingBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 5,
  },
  instructionsCard: {
    flexDirection: 'row',
    backgroundColor: '#EBF4FF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
    alignItems: 'center',
  },
  instructionsText: {
    flex: 1,
    marginLeft: 10,
  },
  instructionsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E40AF',
    marginBottom: 5,
  },
  instructionsDesc: {
    fontSize: 14,
    color: '#3B82F6',
    lineHeight: 20,
  },
  imageContainer: {
    position: 'relative',
    marginBottom: 20,
  },
  capturedImage: {
    width: '100%',
    height: 250,
    borderRadius: 12,
  },
  analyzingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
  },
  analyzingText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  actionButtons: {
    marginBottom: 25,
  },
  cameraButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#22C55E',
    paddingVertical: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  retakeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#3B82F6',
    paddingVertical: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    paddingVertical: 15,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#22C55E',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  uploadButtonText: {
    color: '#22C55E',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  tipsSection: {
    backgroundColor: '#F0F9F0',
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 10,
  },
  tip: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  tipText: {
    fontSize: 14,
    color: '#4B5563',
    marginLeft: 8,
    flex: 1,
  },
});