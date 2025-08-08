
import { StyleSheet } from 'react-native';

export const colors = {
  background: '#f0f4f8',   
  primary: '#239BA7',     
  text: '#1f2937',         
  buttonBg: 'black',     
  buttonText: '#F9CB99',   
  inputBg: '#F3E2D4',      
  inputBorder: '#FAF9EE', 
  resultText: 'black',  
};

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
    justifyContent: 'center',
  },

  containerCentered: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 24,
    textAlign: 'center',
  },

  image: {
    width: 200,
    height: 150,
    borderRadius: 12,
    marginBottom: 30,
  },

  buttonContainer: {
    backgroundColor: colors.buttonBg,
    borderRadius: 8,
    paddingVertical: 14,
    paddingHorizontal: 32,
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: colors.buttonText,
    fontSize: 18,
    fontWeight: '600',
  },

  input: {
    backgroundColor: colors.inputBg,
    borderColor: colors.inputBorder,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: colors.text,
    marginBottom: 20,
  },

  result: {
    marginTop: 24,
    fontSize: 20,
    fontWeight: '600',
    color: colors.resultText,
    textAlign: 'center',
  },
});
