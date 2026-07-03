import React, { useEffect, useMemo, useState } from 'react';
import Styles from './styles.module.scss';
import { getInitials } from 'src/utils/getInitials';
import { useImageCacheStatus } from 'src/hooks/useGlobal';
import { handleLoadedImage } from 'src/store/apps/global';
import { useDispatch } from 'react-redux';

interface MemoizedAvatarProps {
  imageUrl: string;
  username: string;
}
  type ImageStatus = 'valid' | 'invalid' | 'checking';

const MemoizedAvatar = React.memo(({ imageUrl, username }: MemoizedAvatarProps) => {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [initials, setInitials] = useState(getInitials(username));
const dispatch = useDispatch()

const cacheStatus = useImageCacheStatus(imageUrl);
    const [isImageValid, setIsImageValid] = useState<ImageStatus>(
      cacheStatus === 'Valid' ? 'valid' : cacheStatus === 'inValid' ? 'invalid' : 'checking'
    );
    useEffect(() => {
      if (!imageUrl) {
        setIsImageValid('invalid');
        return;
      }

      if (cacheStatus === 'notLoaded') {
        const img = new Image();
        img.src = imageUrl;

        img.onload = () => {
          setIsImageValid('valid');
          dispatch(handleLoadedImage({ imageSrc: imageUrl, validStatus: true }));
        };
        img.onerror = () => {
          setIsImageValid('invalid');
          dispatch(handleLoadedImage({ imageSrc: imageUrl, validStatus: false }));
        };
        return;
      }

      if (cacheStatus === 'Valid') {
        setIsImageValid('valid');
      } else if (cacheStatus === 'inValid') {
        setIsImageValid('invalid');
      }
    }, [cacheStatus, dispatch, imageUrl]);
  
    useMemo(() => {
      if(username && !initials){
        const UserInitials = getInitials(username)
        setInitials(UserInitials)
      }
      
    }, [username]);

  const avatar = useMemo(() => {
    if (isImageValid === 'valid') {
      return (
        <img
          src={imageUrl}
          onLoad={() => setImgLoaded(true)}
          className={`${Styles.avatarImg} ${Styles.loaded}`}
        />
      );
    }
    return <p className={Styles.avatarStyling}>{getInitials(username)}</p>;
  }, [imageUrl, username, isImageValid, imgLoaded]);

  return <>{avatar}</>;
});

MemoizedAvatar.displayName = 'MemoizedAvatar';

export default MemoizedAvatar;