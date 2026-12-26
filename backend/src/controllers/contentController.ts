import { Request, Response, NextFunction } from 'express';
import * as content from '../services/contentService';
import * as info from '../services/enquiryService';
import { AppError } from '../types';

export async function getServices(req: Request, res: Response, next: NextFunction) {
  try {
    const division = typeof req.query.division === 'string' ? req.query.division : undefined;
    const data = await content.listServices(division, req.query.all === 'true');
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

export async function postService(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await content.createService(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

export async function putService(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) throw new AppError(400, 'Invalid service ID.');
    const data = await content.updateService(id, req.body);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

export async function removeService(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) throw new AppError(400, 'Invalid service ID.');
    await content.deleteService(id);
    res.json({ success: true, message: 'Service deleted.' });
  } catch (err) {
    next(err);
  }
}

export async function getGallery(req: Request, res: Response, next: NextFunction) {
  try {
    const category = typeof req.query.category === 'string' ? req.query.category : undefined;
    const data = await content.listGallery(category, req.query.all === 'true');
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

export async function postGallery(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await content.createGalleryItem(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

export async function removeGallery(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) throw new AppError(400, 'Invalid gallery ID.');
    await content.deleteGalleryItem(id);
    res.json({ success: true, message: 'Gallery item deleted.' });
  } catch (err) {
    next(err);
  }
}

export async function submitEnquiry(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await info.createEnquiry(req.body);
    res.status(201).json({
      success: true,
      message: 'Your enquiry has been saved. Our team will reach out shortly.',
      data,
    });
  } catch (err) {
    next(err);
  }
}

export async function getEnquiries(req: Request, res: Response, next: NextFunction) {
  try {
    const status = typeof req.query.status === 'string' ? req.query.status : undefined;
    const data = await info.listEnquiries(status);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

export async function patchEnquiry(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await info.updateEnquiryStatus(
      String(req.params.id),
      req.body.status,
      req.body.adminNotes
    );
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

export async function removeEnquiry(req: Request, res: Response, next: NextFunction) {
  try {
    await info.deleteEnquiry(String(req.params.id));
    res.json({ success: true, message: 'Enquiry deleted.' });
  } catch (err) {
    next(err);
  }
}

export async function fetchBusinessInfo(_req: Request, res: Response, next: NextFunction) {
  try {
    const data = await info.getBusinessInfo();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

export async function putBusinessInfo(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await info.updateBusinessInfo(
      String(req.params.key),
      req.body.value,
      req.body.isPlaceholder
    );
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

export async function fetchSocialLinks(_req: Request, res: Response, next: NextFunction) {
  try {
    const data = await info.getSocialLinks();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

export async function putSocialLink(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await info.updateSocialLink(
      String(req.params.platform),
      req.body.url,
      req.body.placeholderNote,
      req.body.isActive
    );
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

export async function getAdminStats(_req: Request, res: Response, next: NextFunction) {
  try {
    const data = await info.getDashboardStats();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

export function uploadImageHandler(req: Request, res: Response, next: NextFunction) {
  if (!req.file) {
    next(new AppError(400, 'Please select a JPG, PNG, or WEBP image file to upload.'));
    return;
  }
  const imageUrl = `/uploads/${req.file.filename}`;
  res.status(201).json({
    success: true,
    data: {
      filename: req.file.filename,
      imageUrl,
      size: req.file.size,
      mimeType: req.file.mimetype,
    },
  });
}
