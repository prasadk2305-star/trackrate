import Store from '../models/Store.js';
import pool from '../config/db.js';


// @route   POST /api/stores
export const createStore = async (req, res) => {
  try {
    const { name, address, email, owner_id } = req.body;


    if (!name || !address) {
      return res.status(400).json({
        success: false,
        message: 'Please provide store name and address'
      });
    }

 
    if (address.length > 400) {
      return res.status(400).json({
        success: false,
        message: 'Store address must not exceed 400 characters'
      });
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address for the store'
      });
    }

     
    let finalOwnerId = null;

    if (req.user.role === 'owner') {
      
      finalOwnerId = req.user.id;

      
      const [existingStore] = await pool.execute(
        'SELECT id FROM stores WHERE owner_id = ?',
        [finalOwnerId]
      );

      if (existingStore.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Store owner can only have one store'
        });
      }
    } else if (req.user.role === 'admin') {
       
      if (owner_id) {
         
        if (isNaN(parseInt(owner_id))) {
          return res.status(400).json({
            success: false,
            message: 'Owner ID must be a valid number'
          });
        }
        finalOwnerId = parseInt(owner_id);
      } else {
        finalOwnerId = null;  
      }
    } else {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized to create store'
      });
    }

     
    const storeData = {
      name: name.trim(),
      address: address.trim(),
      email: email ? email.trim() : null,   
      owner_id: finalOwnerId,
      added_by: req.user.id
    };

    console.log('Creating store with data:', storeData); 

    const store = await Store.create(storeData);

    res.status(201).json({
      success: true,
      message: 'Store created successfully',
      store
    });

  } catch (error) {
    console.error('Create store error details:', error);
    res.status(500).json({
      success: false,
      message: 'Server error creating store',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

 
// @route   GET /api/stores
export const getStores = async (req, res) => {
  try {
    const filters = {};

    
    if (req.query.search) {
      filters.search = req.query.search;
    }

     
    if (req.user) {
      if (req.user.role === 'owner') {
        
        filters.owner_id = req.user.id;
      }
      
    }

    const stores = await Store.findAll(filters);

    res.json({
      success: true,
      count: stores.length,
      stores
    });

  } catch (error) {
    console.error('Get stores error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching stores'
    });
  }
};

 
// @route   GET /api/stores/:id
export const getStore = async (req, res) => {
  try {
    const store = await Store.findById(req.params.id);

    if (!store) {
      return res.status(404).json({
        success: false,
        message: 'Store not found'
      });
    }

    res.json({
      success: true,
      store
    });

  } catch (error) {
    console.error('Get store error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching store'
    });
  }
};


// @route   PUT /api/stores/:id
export const updateStore = async (req, res) => {
  try {
    const storeId = req.params.id;

    
    const store = await Store.findById(storeId);
    if (!store) {
      return res.status(404).json({
        success: false,
        message: 'Store not found'
      });
    }

     
    if (req.user.role === 'owner' && store.owner_id !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'You can only update your own stores'
      });
    }

     
    if (req.user.role === 'owner' && req.body.owner_id && req.body.owner_id !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Owners cannot transfer store ownership'
      });
    }

    
    if (req.body.address && req.body.address.length > 400) {
      return res.status(400).json({
        success: false,
        message: 'Store address must not exceed 400 characters'
      });
    }

    
    if (req.body.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(req.body.email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address for the store'
      });
    }

    const updated = await Store.update(storeId, req.body);

    if (!updated) {
      return res.status(400).json({
        success: false,
        message: 'Store update failed'
      });
    }

    res.json({
      success: true,
      message: 'Store updated successfully'
    });

  } catch (error) {
    console.error('Update store error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error updating store'
    });
  }
};


// @route   DELETE /api/stores/:id
export const deleteStore = async (req, res) => {
  try {
    const storeId = req.params.id;

   
    const store = await Store.findById(storeId);
    if (!store) {
      return res.status(404).json({
        success: false,
        message: 'Store not found'
      });
    }

    
    if (req.user.role === 'owner' && store.owner_id !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'You can only delete your own stores'
      });
    }

    const deleted = await Store.delete(storeId);

    if (!deleted) {
      return res.status(400).json({
        success: false,
        message: 'Store deletion failed'
      });
    }

    res.json({
      success: true,
      message: 'Store deleted successfully'
    });

  } catch (error) {
    console.error('Delete store error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error deleting store'
    });
  }
};


// @route   GET /api/stores/owner/my-stores
export const getMyStores = async (req, res) => {
  try {
    if (req.user.role !== 'owner') {
      return res.status(403).json({
        success: false,
        message: 'Only store owners can access this endpoint'
      });
    }

    const stores = await Store.getOwnerStores(req.user.id);

    res.json({
      success: true,
      count: stores.length,
      stores
    });

  } catch (error) {
    console.error('Get owner stores error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching owner stores'
    });
  }
};


// @route   GET /api/stores/owner/has-store
export const checkOwnerHasStore = async (req, res) => {
  try {
    if (req.user.role !== 'owner') {
      return res.status(403).json({
        success: false,
        message: 'Only store owners can access this endpoint'
      });
    }

    const [stores] = await pool.execute(
      'SELECT id, name FROM stores WHERE owner_id = ? LIMIT 1',
      [req.user.id]
    );

    const hasStore = stores.length > 0;

    res.json({
      success: true,
      hasStore,
      store: hasStore ? stores[0] : null
    });

  } catch (error) {
    console.error('Check owner store error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error checking store'
    });
  }
};